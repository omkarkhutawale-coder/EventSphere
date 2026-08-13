package com.eventsphere.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.dto.CategoryRequestDTO;
import com.eventsphere.dto.CategoryUpdateDTO;
import com.eventsphere.dto.ServiceCatDto;
import com.eventsphere.entities.ServiceCategory;
import com.eventsphere.exception.ResourceNotFoundException;
import com.eventsphere.repository.ServiceCatRepo;

import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class ServiceCatImpl implements ServiceCat {

    private final ServiceCatRepo serviceCatRepo;
    private final ModelMapper modelMapper;

    @Override
    public List<ServiceCatDto> getAllService() {

        List<ServiceCategory> categories = serviceCatRepo.findAllByDeletedFalse();

        return categories.stream()
                .map(category -> modelMapper.map(category, ServiceCatDto.class))
                .toList();
    }

    @Override
    public String createCategory(CategoryRequestDTO dto) {

        if (serviceCatRepo.existsByNameIgnoreCase(dto.getName())) {
            return "already exists";
        }

        ServiceCategory category = new ServiceCategory();
        category.setName(dto.getName());
        category.setDeleted(false);

        serviceCatRepo.save(category);

        return "created";
    }

    @Override
    public String updateCategory(Long id, CategoryUpdateDTO dto) {

        ServiceCategory category = serviceCatRepo.findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Service category not found: " + id));

        if (serviceCatRepo.existsByNameIgnoreCaseAndIdNot(dto.getName(), id)) {
            return "category already present";
        }

        category.setName(dto.getName());

        serviceCatRepo.save(category);

        return "updated";
    }

    @Override
    public String deleteCategory(Long id) {

        ServiceCategory category = serviceCatRepo.findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Service category not found: " + id));

        category.setDeleted(true);

        serviceCatRepo.save(category);

        return "deleted";
    }
}