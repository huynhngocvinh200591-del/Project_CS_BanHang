// click login or registry
const btnUser = document.querySelector('.site-header__actions');
const elementFromUser = document.querySelector('.auth-wrapper');
btnUser.onclick = function(){
    elementFromUser.classList.remove('auth-wrapper--active')
}

const removeBlock = document.querySelector('.remove_icon');
removeBlock.onclick = function(){
    elementFromUser.classList.add('auth-wrapper--active')
}

const Tabs = document.querySelectorAll('.tab')
const forms = document.querySelectorAll('.form')
Tabs.forEach(function(tab, index){
    const form = forms[index];
    tab.onclick = function(){
        document.querySelector('.tab.active').classList.remove('active');
        this.classList.add('active')
        document.querySelector('.form.active_form').classList.remove('active_form');
        form.classList.add('active_form')
    }
})

// hien ra thong tin nhap vao the password
// Toggle show / hide password
document.querySelectorAll('.eye').forEach(eye => {
    eye.addEventListener('click', function () {
      const input = this.previousElementSibling;
      const icon = this.querySelector('i');
  
      if (!input || input.type === undefined) return;
  
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    });
  });


  // click form add new product
  const btnAddProduct = document.querySelector('.dashboard__add')
  const formAddProduct = document.querySelector('.product-form')
  btnAddProduct.onclick = function(){
    formAddProduct.classList.remove('active_forrm--product')
    
  }
  const btnCloseForm1 = document.querySelector('.product-form__close')
  const btnCloseForm2 = document.querySelector('.product-form__button--secondary')
  btnCloseForm1.onclick = function(){
    formAddProduct.classList.add('active_forrm--product')
  }
  btnCloseForm2.onclick = function(){
    formAddProduct.classList.add('active_forrm--product')
  }
  

