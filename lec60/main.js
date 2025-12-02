document.addEventListener('scroll', function() {
    const stickyContainer = document.querySelector('.sticky-container');
    const innerContent = document.getElementById('innerContent');
  
    // Check if elements are correctly selected
    if (!stickyContainer || !innerContent) return;
  
    // Get the position and dimensions of the sticky container
    const stickyRect = stickyContainer.getBoundingClientRect();
    const innerContentHeight = innerContent.scrollHeight;
    const stickyContainerHeight = stickyContainer.clientHeight;
  
    // Only apply transformation when the sticky container is in view
    if (stickyRect.top <= 0 && stickyRect.bottom >= window.innerHeight) {
      // Calculate the amount by which the inner content should move up
      const distanceScrolled = Math.min(
        innerContentHeight - stickyContainerHeight,
        Math.abs(stickyRect.top)
      );
  
      // Apply the transform to move the inner content upwards
      innerContent.style.transform = `translateY(-${distanceScrolled}px)`;
    } else {
      // Reset the inner content position if sticky container is out of view
      innerContent.style.transform = 'translateY(0)';
    }
  });
  