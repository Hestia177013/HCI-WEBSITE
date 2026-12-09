// 1. HOUSING DATA ARRAY
// Replace 'image' URLs with your own local image paths like 'images/house1.jpg'
const properties = [
    {
        id: 1,
        title: "Cozy Maplewood Studio Apartment",
        type: "For Rent",
        category: "Apartment",
        price: "₱12,500",
        period: "/ month",
        location: "Makati, Metro Manila",
        beds: "1 Bed",
        baths: "1 Bath",
        area: "32 sqm",
        accessibility: "Elevator access, 5 mins walk to LRT/Jeepney terminal",
        amenities: ["Near Transit", "24/7 Security", "Air Conditioning", "Wi-Fi Ready"],
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
        description: "A comfortable, move-in-ready studio apartment ideal for students and young professionals seeking convenience and safety."
    },
    {
        id: 2,
        title: "Sunnyvale Rent-to-Own Townhouse",
        type: "Rent-to-Own",
        category: "House",
        price: "₱18,000",
        period: "/ month (10 yrs)",
        location: "Bacoor, Cavite",
        beds: "3 Beds",
        baths: "2 Baths",
        area: "75 sqm",
        accessibility: "Near highway exit, ground-floor bedroom available",
        amenities: ["Pet-Friendly", "24/7 Security", "Garage", "Pocket Garden"],
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
        description: "Start living in your own home today with zero lump-sum downpayment. Monthly payments go directly toward ownership."
    },
    {
        id: 3,
        title: "Cedar Heights Modern Family House",
        type: "For Sale",
        category: "House",
        price: "₱4,200,000",
        period: "Total Price",
        location: "Quezon City, Metro Manila",
        beds: "4 Beds",
        baths: "3 Baths",
        area: "140 sqm",
        accessibility: "Wide doorway ramps, close to schools & hospitals",
        amenities: ["Wheelchair Accessible", "Pet-Friendly", "24/7 Security", "2-Car Garage"],
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
        description: "Spacious single-attached house built for long-term family comfort with peaceful surroundings and full accessibility."
    },
    {
        id: 4,
        title: "Breezeview 2-Bedroom Apartment",
        type: "For Rent",
        category: "Apartment",
        price: "₱19,500",
        period: "/ month",
        location: "Makati City, Metro Manila",
        beds: "2 Beds",
        baths: "1 Bath",
        area: "54 sqm",
        accessibility: "Wheelchair ramp lobby, 3 mins to bus stop",
        amenities: ["Wheelchair Accessible", "Near Transit", "24/7 Security", "Balcony"],
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
        description: "Bright and airy apartment in the heart of the city, giving you short commutes and maximum relaxation at home."
    },
    {
        id: 5,
        title: "Oakridge Rent-to-Own Condo Unit",
        type: "Rent-to-Own",
        category: "Apartment",
        price: "₱22,000",
        period: "/ month",
        location: "Mandaluyong City, Metro Manila",
        beds: "2 Beds",
        baths: "1 Bath",
        area: "48 sqm",
        accessibility: "Direct bridgeway to MRT station & mall",
        amenities: ["Near Transit", "24/7 Security", "Swimming Pool", "Gym"],
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        description: "Own a city apartment without bank stress. Includes full access to wellness amenities and shopping centers."
    },
    {
        id: 6,
        title: "Greenfield Bungalow Home",
        type: "For Sale",
        category: "House",
        price: "₱3,150,000",
        period: "Total Price",
        location: "Santa Rosa, Laguna",
        beds: "3 Beds",
        baths: "2 Baths",
        area: "110 sqm",
        accessibility: "Single-level step-free layout for seniors",
        amenities: ["Wheelchair Accessible", "Pet-Friendly", "Backyard", "Near Transit"],
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
        description: "A serene single-story home with a wide backyard—ideal for retirees, pet owners, and growing families."
    },
    {
        id: 7,
        title: "Small House with Garden",
        type: "For Sale",
        category: "House",
        price: "₱1,500,000",
        period: "Total Price",
        location: "Mandaluyong City, Metro Manila",
        beds: "5 Beds",
        baths: "2 Baths",
        area: "80 sqm",
        accessibility: "Luxury home with city views",
        amenities: ["24/7 Security", "Garden", "Public Park Access", "Pet-Friendly, near Transit"],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        description: "A charming small house with a private garden, perfect for families seeking tranquility in the city."
    },
    {
        id: 8,
        title: "Downtown Loft Apartment",
        type: "For Sale",
        category: "Apartment",
        price: "₱4,500,000",
        period: "Total Price",
        location: "Mandaluyong City, Metro Manila",
        beds: "2 Beds",
        baths: "2 Baths",
        area: "60 sqm",
        accessibility: "Modern design with high ceilings and city views",
        amenities: ["24/7 Security", "Gym", "Swimming Pool", "Near Transit"],
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0f38?auto=format&fit=crop&w=800&q=80",
        description: "A stylish downtown loft with modern amenities and breathtaking city views."
    },
    {
        id: 9,
        title: "Seaside Villa Retreat",
        type: "For Sale",
        category: "House",
        price: "₱8,000,000",
        period: "Total Price",
        location: "Cebu City, Cebu",
        beds: "4 Beds",
        baths: "3 Baths",
        area: "200 sqm",
        accessibility: "Stunning ocean views and private beach access",
        amenities: ["Private Beach", "Swimming Pool", "Gym", "24/7 Security"],
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        description: "A luxurious seaside villa with breathtaking ocean views and private beach access."
    },
    {
        id: 10,
        title: "Urban Studio Apartment",
        type: "For Sale",
        category: "Apartment",
        price: "₱2,500,000",
        period: "Total Price",
        location: "Mandaluyong City, Metro Manila",
        beds: "1 Bed",
        baths: "1 Bath",
        area: "40 sqm",
        accessibility: "Compact and modern studio with city views",
        amenities: ["24/7 Security", "Gym", "Near Transit"],
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0f38?auto=format&fit=crop&w=800&q=80",
        description: "A cozy urban studio apartment with modern amenities and convenient city location."
    }
];

let selectedForCompare = [];

// 2. RENDER PROPERTY CARDS
function renderProperties(list) {
    const grid = document.getElementById('propertyGrid');
    const countLabel = document.getElementById('resultsCount');
    grid.innerHTML = '';

    countLabel.textContent = `Showing ${list.length} ${list.length === 1 ? 'property' : 'properties'}`;

    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No properties match your filters. Try resetting your search!</p>`;
        return;
    }

    list.forEach(item => {
        let badgeClass = 'badge-rent';
        if (item.type === 'Rent-to-Own') badgeClass = 'badge-rto';
        if (item.type === 'For Sale') badgeClass = 'badge-sale';

        const isChecked = selectedForCompare.includes(item.id) ? 'checked' : '';

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.image}" alt="${item.title}">
                <span class="badge-type ${badgeClass}">${item.type}</span>
                <span class="badge-category">${item.category}</span>
            </div>
            <div class="card-body">
                <div class="card-price">${item.price} <span>${item.period}</span></div>
                <h4 class="card-title">${item.title}</h4>
                <div class="card-location">📍 ${item.location}</div>
                <div class="card-specs">
                    <span>🛏️ ${item.beds}</span>
                    <span>🚿 ${item.baths}</span>
                    <span>📐 ${item.area}</span>
                </div>
                <div class="amenities-tags">
                    ${item.amenities.map(a => `<span class="tag">${a}</span>`).join('')}
                </div>
                <div class="card-footer">
                    <label class="compare-label">
                        <input type="checkbox" ${isChecked} onchange="toggleCompare(${item.id}, this)">
                        Compare
                    </label>
                    <button class="btn-details" onclick="openDetailModal(${item.id})">View Details</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 3. FILTERING LOGIC
function filterProperties() {
    const type = document.getElementById('filterType').value;
    const category = document.getElementById('filterCategory').value;
    const location = document.getElementById('filterLocation').value.toLowerCase();
    const amenity = document.getElementById('filterAmenity').value;

    const filtered = properties.filter(item => {
        const matchType = (type === 'all') || (item.type === type);
        const matchCategory = (category === 'all') || (item.category === category);
        const matchLocation = item.location.toLowerCase().includes(location) || item.title.toLowerCase().includes(location);
        const matchAmenity = (amenity === 'all') || item.amenities.includes(amenity);

        return matchType && matchCategory && matchLocation && matchAmenity;
    });

    renderProperties(filtered);
}

function quickFilter(typeValue) {
    document.getElementById('filterType').value = typeValue;
    filterProperties();
}

function resetFilters() {
    document.getElementById('filterType').value = 'all';
    document.getElementById('filterCategory').value = 'all';
    document.getElementById('filterLocation').value = '';
    document.getElementById('filterAmenity').value = 'all';
    renderProperties(properties);
}

// 4. COMPARISON TOOL LOGIC
function toggleCompare(id, checkbox) {
    if (checkbox.checked) {
        if (selectedForCompare.length >= 3) {
            alert("You can compare up to 3 properties at a time.");
            checkbox.checked = false;
            return;
        }
        selectedForCompare.push(id);
    } else {
        selectedForCompare = selectedForCompare.filter(item => item !== id);
    }

    const bar = document.getElementById('compareBar');
    const text = document.getElementById('compareCountText');
    text.textContent = `${selectedForCompare.length} ${selectedForCompare.length === 1 ? 'property' : 'properties'} selected`;

    if (selectedForCompare.length > 0) {
        bar.classList.add('active');
    } else {
        bar.classList.remove('active');
    }
}

function openCompareModal() {
    const selectedItems = properties.filter(p => selectedForCompare.includes(p.id));
    const container = document.getElementById('compareTableContainer');

    let html = `<table class="compare-table">
        <tr>
            <th>Feature</th>
            ${selectedItems.map(p => `<td><strong>${p.title}</strong></td>`).join('')}
        </tr>
        <tr>
            <th>Option & Type</th>
            ${selectedItems.map(p => `<td>${p.type} (${p.category})</td>`).join('')}
        </tr>
        <tr>
            <th>Cost</th>
            ${selectedItems.map(p => `<td><strong style="color:var(--primary)">${p.price}</strong> ${p.period}</td>`).join('')}
        </tr>
        <tr>
            <th>Location</th>
            ${selectedItems.map(p => `<td>${p.location}</td>`).join('')}
        </tr>
        <tr>
            <th>Size & Rooms</th>
            ${selectedItems.map(p => `<td>${p.beds}, ${p.baths} (${p.area})</td>`).join('')}
        </tr>
        <tr>
            <th>Accessibility</th>
            ${selectedItems.map(p => `<td>${p.accessibility}</td>`).join('')}
        </tr>
        <tr>
            <th>Amenities</th>
            ${selectedItems.map(p => `<td>${p.amenities.join(', ')}</td>`).join('')}
        </tr>
    </table>`;

    container.innerHTML = html;
    document.getElementById('compareModal').classList.add('open');
}

// 5. DETAIL & INQUIRY MODAL
function openDetailModal(id) {
    const item = properties.find(p => p.id === id);
    const content = document.getElementById('detailModalContent');

    content.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="modal-hero-img">
        <span class="modal-badge">${item.type} • ${item.category}</span>
        <h2 style="margin-top:10px; color:var(--secondary);">${item.title}</h2>
        <p style="color:var(--text-muted); margin-bottom:12px;">📍 ${item.location}</p>
        <h3 style="color:var(--primary); margin-bottom:14px;">${item.price} <span style="font-size:14px; font-weight:normal; color:var(--text-muted);">${item.period}</span></h3>
        <p style="margin-bottom:14px;">${item.description}</p>
        <p style="font-size:14px; margin-bottom:8px;"><strong>♿ Accessibility:</strong> ${item.accessibility}</p>
        <p style="font-size:14px; margin-bottom:16px;"><strong>✨ Amenities:</strong> ${item.amenities.join(' • ')}</p>

        <form class="inquiry-form" onsubmit="submitInquiry(event, '${item.title}')">
            <h4>Schedule a Visit or Inquire</h4>
            <input type="text" placeholder="Your Full Name" required>
            <input type="email" placeholder="Your Email Address" required>
            <textarea rows="3" placeholder="Hi! I'm interested in ${item.title}. When can I schedule a viewing?" required></textarea>
            <button type="submit" class="btn-details btn-submit-inquiry">Send Inquiry</button>
        </form>
    `;

    document.getElementById('detailModal').classList.add('open');
}

function submitInquiry(event, title) {
    event.preventDefault();
    alert(`Thank you! Your inquiry for "${title}" has been sent. An agent will contact you shortly.`);
    closeModal('detailModal');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('open');
}

// Initial load when page opens
document.addEventListener('DOMContentLoaded', () => {
    renderProperties(properties);
});