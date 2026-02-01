
  let lastScrollTop = 0;
  const header = document.querySelector('.site-header');

  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scroll xuống → ẩn header
      header.classList.add('site-header--hidden');
    } else {
      // Scroll lên → hiện header
      header.classList.remove('site-header--hidden');
    }

    lastScrollTop = scrollTop;
  });


  const track = document.querySelector('.slider-track');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  let index = 0;
  const imageWidth = 216; // 200px + 16px gap
  const visibleImages = 3;
  const totalImages = track.children.length;

  nextBtn.onclick = function() {
      if (index < totalImages - visibleImages) {
          index++;
          track.style.transform = `translateX(-${index * imageWidth}px)`;
      }
  };

  prevBtn.onclick = function() {
      if (index > 0) {
          index--;
          track.style.transform = `translateX(-${index * imageWidth}px)`;
      }
  };

  const text = document.querySelector(".main__img--come");

  const observer = new IntersectionObserver(
      (entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  text.classList.add("show");   // scroll xuống → hiện
              } else {
                  text.classList.remove("show"); // scroll lên → mất
              }
          });
      },
      {
          threshold: 0.4 // 40% banner xuất hiện thì chạy hiệu ứng
      }
  );
  
  observer.observe(text);