package com.eventsphere.service;

import java.util.List;

import com.eventsphere.dto.CategoryRequestDTO;
import com.eventsphere.dto.CategoryUpdateDTO;
import com.eventsphere.dto.ServiceCatDto;

public interface ServiceCat {

    List<ServiceCatDto> getAllService();

    String createCategory(CategoryRequestDTO dto);

    String updateCategory(Long id, CategoryUpdateDTO dto);

    String deleteCategory(Long id);
}