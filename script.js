  
    // DOM elements
    const galleryView = document.getElementById('galleryView');
    const galleryTitle = document.getElementById('galleryTitle');
    const galleryGrid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    // Track current section and image for actions
    let currentSection = '';
    let currentImageSrc = '';

    // Function to open a gallery section
    function openGallery(sectionName) {
      currentSection = sectionName;
      galleryTitle.textContent = sectionName;
      galleryGrid.innerHTML = '';
      const images = galleryData[sectionName] || [];

      images.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `<img src="${image.src}" alt="${image.caption}">`;
        galleryItem.addEventListener('click', () => {
          openLightbox(image.src, image.caption);
        });
        galleryGrid.appendChild(galleryItem);
      });

      galleryView.style.display = 'block';
      galleryView.scrollTo(0, 0);
    }

    // Function to close the gallery view
    function closeGallery() {
      galleryView.style.display = 'none';
    }

    // Function to open lightbox with full-size image
    function openLightbox(src, caption) {
      currentImageSrc = src;
      lightboxImage.src = src;
      lightboxCaption.textContent = caption;
      lightbox.style.display = 'flex';
    }

    // Function to close the lightbox
    function closeLightbox() {
      lightbox.style.display = 'none';
      currentImageSrc = '';
    }

    
    // Function to copy image URL
    function copyImageUrl() {
      navigator.clipboard.writeText(currentImageSrc).then(() => {
        alert('Image URL copied to clipboard!');
      }).catch(err => {
        console.error('Copy failed:', err);
        alert('Failed to copy URL.');
      });
    }

    // Function to rename image
    function renameImage() {
      const newCaption = prompt('Enter new caption for the image:', lightboxCaption.textContent);
      if (newCaption && newCaption.trim() !== '') {
        // Update caption in galleryData for all sections containing the image
        Object.keys(galleryData).forEach(section => {
          const images = galleryData[section];
          const image = images.find(img => img.src === currentImageSrc);
          if (image) {
            image.caption = newCaption.trim();
          }
        });
        lightboxCaption.textContent = newCaption.trim();
        // Refresh gallery if open
        if (galleryView.style.display === 'block') {
          openGallery(currentSection);
        }
      }
    }

    // Function to delete image
    function deleteImage() {
      if (confirm('Are you sure you want to delete this image?')) {
        // Remove image from all sections in galleryData
        Object.keys(galleryData).forEach(section => {
          galleryData[section] = galleryData[section].filter(img => img.src !== currentImageSrc);
        });
        closeLightbox();
        // Refresh gallery if open
        if (galleryView.style.display === 'block') {
          openGallery(currentSection);
        }
      }
    }

    // Function to download image
    function downloadImage() {
      const link = document.createElement('a');
      link.href = currentImageSrc;
      link.download = currentImageSrc.split('/').pop(); // Use filename from URL
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
      if (lightbox.style.display === 'flex' && e.key === 'Escape') {
        closeLightbox();
      }
    });