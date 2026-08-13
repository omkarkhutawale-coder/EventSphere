import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CategoryService from "../../services/CategoryService";
import VendorService from "../../services/VendorService";
import BookingForm from "../../components/customer/BookingForm";
import { toast } from "react-toastify";

import {
  FaSearch,
  FaMapMarkerAlt,
  FaFilter,
  FaStar,
  FaRupeeSign
} from "react-icons/fa";

const sampleAllListings = [
  {
    id: 101,
    title: "Royal Grand Cinematic Wedding Shoot",
    categoryName: "Photography",
    price: 45000,
    city: "Pune",
    description: "4K Drone Videography, Candid Wedding Photography & Pre-Wedding Teaser.",
    photoUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
    vendor: { id: 1, businessName: "Starlight Cine Studio", city: "Pune", email: "starlight@studio.com" }
  },
  {
    id: 102,
    title: "Enchanted Palace Floral & LED Stage Decor",
    categoryName: "Decoration",
    price: 80000,
    city: "Mumbai",
    description: "Luxury Mandap setup, fresh orchid floral arches & ambient LED lighting.",
    photoUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
    vendor: { id: 2, businessName: "Elite Stage Crafters", city: "Mumbai", email: "elitesage@crafters.com" }
  },
  {
    id: 103,
    title: "Gourmet Royal Buffet & Live Food Counters",
    categoryName: "Catering",
    price: 65000,
    city: "Pune",
    description: "Multi-cuisine vegetarian & non-veg live counters, mocktails & dessert bar.",
    photoUrl: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600",
    vendor: { id: 3, businessName: "Royal Flavors Catering", city: "Pune", email: "royalflavors@catering.com" }
  },
  {
    id: 104,
    title: "Concert Bass Sound & Intelligent DJ Night",
    categoryName: "DJ & Sound",
    price: 35000,
    city: "Pune",
    description: "JBL Line Array Sound, CO2 jet blasters, moving head lasers & live DJ.",
    photoUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600",
    vendor: { id: 4, businessName: "Beat Masters Entertainment", city: "Pune", email: "beatmasters@eventsphere.com" }
  },
  {
    id: 105,
    title: "Grand Millennium AC Banquet & Open Lawns",
    categoryName: "Venue & Banquets",
    price: 120000,
    city: "Mumbai",
    description: "1500+ Capacity AC Hall, lush green lawns & 50+ luxury valet parking spaces.",
    photoUrl: "https://images.unsplash.com/photo-1544077960-604201fe74bc?w=600",
    vendor: { id: 5, businessName: "Millennium Palaces", city: "Mumbai", email: "millennium@venues.com" }
  },
  {
    id: 106,
    title: "Superstar Birthday Theme Party & Magic Show",
    categoryName: "Birthday Planner",
    price: 25000,
    city: "Nagpur",
    description: "Custom balloon arches, mascot show, live magic tricks & chocolate fountain.",
    photoUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600",
    vendor: { id: 6, businessName: "FunKids Celebrations", city: "Nagpur", email: "funkids@celebrations.com" }
  },
  {
    id: 107,
    title: "Destination Wedding Complete Management",
    categoryName: "Wedding Planner",
    price: 180000,
    city: "Goa",
    description: "Full Sangeet choreography, hospitality, guest management & bridal entry.",
    photoUrl: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600",
    vendor: { id: 7, businessName: "Royal Knot Planners", city: "Goa", email: "royalknot@planners.com" }
  },
  {
    id: 108,
    title: "VIP Lounge & Cocktail Night Organizer",
    categoryName: "Party Organizer",
    price: 50000,
    city: "Pune",
    description: "Custom bar setup, mixologist show, LED dance floor & private security.",
    photoUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600",
    vendor: { id: 8, businessName: "Elite Nightlife Co.", city: "Pune", email: "elitenightlife@eventsphere.com" }
  },
  {
    id: 109,
    title: "Corporate Annual Award Show & LED Wall",
    categoryName: "Corporate Event",
    price: 95000,
    city: "Mumbai",
    description: "P3 LED Screen Wall, stage rigging, podium sound & corporate gift branding.",
    photoUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600",
    vendor: { id: 9, businessName: "Apex Corporate Events", city: "Mumbai", email: "apex@corporateevents.com" }
  }
];

const BrowseServices = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryCategory = searchParams.get("category") || searchParams.get("categoryId") || "";

  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(queryCategory);
  const [cityFilter, setCityFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedListing, setSelectedListing] = useState(null);

  useEffect(() => {
    if (queryCategory) {
      setSelectedCat(queryCategory);
    }
  }, [queryCategory]);

  useEffect(() => {
    fetchCategories();
    fetchListings();
  }, []);

  const handleToggleWishlist = (item) => {
    try {
      const stored = localStorage.getItem("eventsphere_wishlist");
      let list = stored ? JSON.parse(stored) : [];
      const exists = list.some((w) => w.id === item.id);

      if (exists) {
        list = list.filter((w) => w.id !== item.id);
        localStorage.setItem("eventsphere_wishlist", JSON.stringify(list));
        toast.info(`Removed "${item.title || 'service'}" from Wishlist`);
      } else {
        const wishItem = {
          id: item.id,
          title: item.title,
          vendorName: item.vendor?.businessName || "Verified Vendor",
          categoryName: item.categoryName || "Event Service",
          city: item.city || "Pune",
          price: item.price,
          rating: 4.9,
          photoUrl: item.photoUrl,
          description: item.description,
        };
        list.push(wishItem);
        localStorage.setItem("eventsphere_wishlist", JSON.stringify(list));
        toast.success(`❤️ Saved "${item.title}" to Wishlist!`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await CategoryService.getAllCategories();
      setCategories(data || []);
    } catch (error) {
      console.log("Category loading error", error);
      setCategories([]);
    }
  };

  const fetchListings = async () => {
    try {
      setLoading(true);
      const data = await VendorService.getListings("", null);
      if (Array.isArray(data) && data.length > 0) {
        setListings(data);
      } else {
        setListings(sampleAllListings);
      }
    } catch (error) {
      console.log("Listing loading notice, using catalog:", error);
      setListings(sampleAllListings);
    } finally {
      setLoading(false);
    }
  };

  const displayedListings = listings.filter((item) => {
    if (item.deleted || (item.vendor && item.vendor.deleted)) {
      return false;
    }

    const term = searchTerm.toLowerCase();
    const titleMatch = (item.title || "").toLowerCase().includes(term);
    const descMatch = (item.description || "").toLowerCase().includes(term);
    const vendorMatch = (item.vendor?.businessName || "").toLowerCase().includes(term);
    const searchMatch = titleMatch || descMatch || vendorMatch;

    const selCatLower = (selectedCat || "").toLowerCase();
    const catMatch =
      !selectedCat ||
      selCatLower.trim() === "" ||
      selCatLower === "all categories" ||
      String(item.categoryId) === String(selectedCat) ||
      String(item.category?.id) === String(selectedCat) ||
      (item.categoryName && String(item.categoryName).toLowerCase().includes(selCatLower)) ||
      (item.category?.name && String(item.category?.name).toLowerCase().includes(selCatLower)) ||
      (item.title && String(item.title).toLowerCase().includes(selCatLower)) ||
      (item.description && String(item.description).toLowerCase().includes(selCatLower));

    const cityMatch =
      !cityFilter ||
      (item.city && item.city.toLowerCase().includes(cityFilter.toLowerCase())) ||
      (item.vendor?.city && item.vendor.city.toLowerCase().includes(cityFilter.toLowerCase()));

    return searchMatch && catMatch && cityMatch;
  });








return (

<div className="container-fluid py-4 px-lg-5">



<div className="d-flex justify-content-between mb-4">


<div>

<h2 className="fw-bold">
Explore Services & Vendors
</h2>


<p className="text-muted">
Book verified event services
</p>


</div>



<span
  className="badge px-4 py-3 rounded-pill shadow text-white fw-bold d-inline-flex align-items-center"
  style={{
    background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 50%, #6610f2 100%)",
    fontSize: "16px",
    letterSpacing: "0.5px"
  }}
>
  ✨ {displayedListings.length} Services Available
</span>


</div>





{/* FILTERS */}

<div className="card shadow-sm border-0 rounded-4 p-3 mb-4">


<div className="row g-3">



<div className="col-md-5">

<div className="input-group">


<span className="input-group-text">

<FaSearch/>

</span>


<input

className="form-control"

placeholder="Search service..."

value={searchTerm}

onChange={
(e)=>setSearchTerm(e.target.value)
}

/>


</div>

</div>





<div className="col-md-4">


<div className="input-group">


<span className="input-group-text">

<FaFilter/>

</span>


<select

className="form-select"

value={selectedCat}

onChange={(e)=>{


setSelectedCat(
e.target.value
);


setSearchParams(
e.target.value?
{
category:e.target.value
}
:{}
);


}}

>


<option value="">
All Categories
</option>



                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}



</select>


</div>


</div>







<div className="col-md-3">


<div className="input-group">


<span className="input-group-text">

<FaMapMarkerAlt/>

</span>



<input

className="form-control"

placeholder="City"

value={cityFilter}

onChange={
(e)=>setCityFilter(e.target.value)
}

/>



</div>


</div>



</div>


</div>









{
loading ?


<div className="text-center py-5">


<div className="spinner-border">
</div>


<p>
Loading services...
</p>


</div>



:

displayedListings.length===0 ?



<div className="text-center py-5">


<h4>
No services found
</h4>


<p>
No vendor listings available.
</p>


</div>



:



<div className="row g-4">


{

displayedListings.map(item=>(


<div

className="col-md-6 col-lg-4"

key={item.id}

>


<div className="card h-100 shadow-sm rounded-4 overflow-hidden">


<img

src={
item.photoUrl ||
"https://via.placeholder.com/600"
}

className="card-img-top"

style={{
height:"220px",
objectFit:"cover"
}}

/>



<div className="card-body">


<span className="badge bg-primary">

{
item.categoryName ||
"Event Service"
}

</span>





<h5 className="mt-3 fw-bold">

{item.title}

</h5>




<p className="text-muted">

{item.description}

</p>





{
item.vendor &&
<p className="text-primary">

Provided By:

{
item.vendor.businessName
}

</p>

}






<div className="d-flex justify-content-between align-items-center">

<h4>

<FaRupeeSign/>

{
Number(item.price)
.toLocaleString("en-IN")
}


</h4>

<div className="d-flex gap-2">
<button
className="btn btn-outline-danger btn-sm rounded-circle p-2"
onClick={()=>handleToggleWishlist(item)}
title="Save to Wishlist"
>
❤️
</button>

<button
className="btn btn-primary rounded-pill px-3"
onClick={()=>
setSelectedListing(item)
}
>
Book Now
</button>
</div>

</div>




</div>


</div>



</div>


))


}


</div>


}








{
selectedListing &&


<BookingForm

listing={selectedListing}

vendor={selectedListing.vendor}

onClose={()=>
setSelectedListing(null)
}


onSuccess={()=>
setSelectedListing(null)
}


/>

}



</div>


);


};


export default BrowseServices;