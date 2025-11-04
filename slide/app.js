let container = document.querySelector('.container'); 
let items = document.querySelector('.items'); 
let indicator = document.querySelector('.indicator'); 
let itemElement = document.querySelectorAll('.item'); 
let previewImage = document.querySelector('.img-preview img'); 
let itemImage = document.querySelectorAll('.item img'); 
let beforeImg = document.querySelector('.before-img img')
let croix = document.querySelector('.croix')


beforeImg.addEventListener('click', ()=>{
    
    container.classList.add('open'); 
    container.style.display = 'block'; 

})
croix.addEventListener('click', ()=>{
    
    container.classList.remove('open'); 
    container.style.display = 'none'; 

})



let isVertical = window.innerWidth <= 900; 

let dimensions = {
    itemSize: 0,
    containerSize: 0, 
    indicatorSize: 0, 
}; 

let maxTranslate = 0; 
let currentTranslate = 0; 
let targetTranslate = 0; 
let isClickMove = false; 
const activeItemOpacity = 0.3;
let currentImageIndex = -1;                         

// Fonction d'interpolation linéaire pour lisser les animations

function lerp(start, end, factor) {
    return start + (end - start) * factor; 
}

function updateDimension() {
    isHorizontal = window.innerWidth <= 900; 
    if (isVertical) {
        dimensions = {
            itemSize: itemElement[0].getBoundingClientRect().height, 
            containerSize: items.getBoundingClientRect().height,
            indicatorSize: indicator.getBoundingClientRect().height
        }; 
    } else {
        dimensions = {
            itemSize: itemElement[0].getBoundingClientRect().width, 
            containerSize: items.scrollWidth,
            indicatorSize: indicator.getBoundingClientRect().width
        }; 
    }
    return dimensions; 
}

dimensions = updateDimension(); 
maxTranslate = dimensions.containerSize - dimensions.indicatorSize; 

function getItemInIndicator(){
    itemImage.forEach((img) => (img.style.opacity = 1)); 

    const indicatorStart = -currentTranslate; 
    const indicatorEnd = indicatorStart + dimensions.indicatorSize; 

    let maxOverlap = 0; 
    let selectedIndex = 0; 

    itemElement.forEach((item, index) => {
        const itemStart = index * dimensions.itemSize;
        const itemEnd = itemStart + dimensions.itemSize;

        const overlapStart = Math.max(indicatorStart, itemStart); 
        const overlapEnd = Math.min(indicatorEnd, itemEnd); 
        const overlap = Math.max(0, overlapEnd - overlapStart);

        if (overlap > maxOverlap) {
            maxOverlap = overlap; 
            selectedIndex = index; 
        }
    }); 

    itemImage[selectedIndex].style.opacity = activeItemOpacity; 
    return selectedIndex; 
}

function updatePreviewImage(index){
    if (currentImageIndex !== index) {
        currentImageIndex = index;
        const targetItem = itemElement[index].querySelector('img'); 
        const targetSrc = targetItem.getAttribute("src"); 
        previewImage.setAttribute("src", targetSrc); 
    }
}

function animate() {
    const lerpFactor = isClickMove ? 0.05 : 0.075; 
    currentTranslate = lerp(currentTranslate, targetTranslate, lerpFactor); 

    if (Math.abs(currentTranslate - targetTranslate) > 0.01) {
        const transform = isVertical
            ?`translateY(${currentTranslate}px)`
            :`translateX(${currentTranslate}px)`
        items.style.transform = transform; 

        const activeIndex = getItemInIndicator(); 
        updatePreviewImage(activeIndex); 
    } else {
        isClickMove = false; 
    }

    requestAnimationFrame(animate);
}

container.addEventListener("wheel", (e) => {
    e.preventDefault();
    isClickMove = false; 

    let delta = e.deltaY; 
    const scrollVelocity = Math.min(Math.max(delta * 0.5, -20), 20);

    targetTranslate = Math.min(
        //soutraire pour mettre à jour la position du scroll.
        Math.max(targetTranslate - scrollVelocity, -maxTranslate), 0
    ); 
}, { passive: false }); 

let touchStartY = 0; 

container.addEventListener('touchstart', (e) => {
    if (isVertical) {
        touchStartY = e.touches[0].clientY;
    }
});

container.addEventListener('touchmove', (e) => {
    if (isVertical) {
        let touchY = e.touches[0].clientY;
        const deltaY = touchStartY - touchY;
        
        const delta = deltaY; 
        const scrollVelocity = Math.min(Math.max(delta * 0.5, -20), 20);
        
        targetTranslate = Math.min(
            Math.max(targetTranslate - scrollVelocity, -maxTranslate), 0
        ); 
    
        touchStartY = touchY; 
        e.preventDefault(); 
    }
}, { passive: false }); 

itemElement.forEach((item, index) => {
    item.addEventListener("click", () => {
        isClickMove = true; 
        targetTranslate = -index * dimensions.itemSize + 
            (dimensions.indicatorSize - dimensions.itemSize) / 2; 
    
        targetTranslate = Math.max(Math.min(targetTranslate, 0), -maxTranslate); 
    }); 
}); 

window.addEventListener('resize', () => {
    dimensions = updateDimension(); 
    const newMaxTranslate = dimensions.containerSize - dimensions.indicatorSize; 

    targetTranslate = Math.min(Math.max(targetTranslate, -newMaxTranslate), 0); 
    currentTranslate = targetTranslate; 

    const transform = isV
        ? `translateX(${currentTranslate}px)`
        : `translateY(${currentTranslate}px)`; 

    items.style.transform = transform; 
}); 

itemImage[0].style.opacity = activeItemOpacity; 
updatePreviewImage(0); 
animate();


