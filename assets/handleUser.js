
//login
function validator (options) {
    function getParent (element , selector) {
      while (element.parentElement) {
        if (element.parentElement.matches(selector)){
          return element.parentElement;
        }
        element = element.parentElement;
      }
    }

  
    function validate (inputElement, rule) {
      var errorMessege= rule.test(inputElement.value);
      var errorElement= getParent(inputElement, options.formGroup).querySelector(options.errorSelector);
      if(errorMessege){
        errorElement.innerText = errorMessege;
        getParent(inputElement, options.formGroup).classList.add(options.errorClass);
      }else{
        errorElement.innerText ='';
        getParent(inputElement, options.formGroup).classList.remove(options.errorClass);
      }
      return !errorMessege;
    }
    //lay element cua from con validate
    var formElement =document.querySelector (options.form);
    if (formElement) {
      //khi submid form
      formElement.onsubmit = function (event) {
        event.preventDefault();
  
        var isFormValid = true;
        //lap qua tung rule va validate
        options.rules.forEach (function (rule) {
          var inputElement =formElement.querySelector(rule.selector);
          var isValid = validate(inputElement, rule);
          if (!isValid) {
            isFormValid = false;
          }
        });
        if (isFormValid) {
          if(typeof options.onsubmit ==='function') {
            var enableInput = formElement.querySelectorAll('[name]');
            var formValue = Array.from(enableInput).reduce(function (value , input) {
             value[input.name] = input.value ;
              return value;
            },{});
            options.onsubmit(formValue);
          }
        }
      }
    
      //lap qua cac phan tu trong rule va xu ly
      options.rules.forEach(function (rule) {
        var inputElement =formElement.querySelector(rule.selector);
        //console.log(inputElement)
        if(inputElement){
          // xu li truong hop mat error blur khoi input
          inputElement.onblur=function () {
            validate(inputElement, rule);
          }
          // xu li mat error khi ng dung nhap vao input
          inputElement.oninput=function () {
            var errorElement=getParent(inputElement, options.formGroup).querySelector(options.errorSelector);
            errorElement.innerText ='';
            getParent(inputElement, options.formGroup).classList.remove(options.errorClass);
          }
        }
      })
    }
  }
  //dinh nghia rules
  // validator.isRequired = function (selector) {
  //   return {
  //     selector : selector,
  //     test :function (value){
  //       return value.trim() ? undefined : 'vui long nhap thong tin nguoi dung'
  //     }
  //   }
  // }
  // validate email
  validator.isEmail= function (selector) {
    return {
      selector : selector,
      test :function(value){
        // kiem tra email phai co @
        var emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        return emailRegex.test(value) ? undefined :'Email khong dung !!!!'
  
      }
    }
  }
  validator.isMinLength=function (selector,min) {
    return {
      selector : selector,
      test: function(value){
        return value.length >= min ? undefined: `vui long nhap vao toi thieu ${min} ki tu `
      }
    }
  }
  validator.isConfimed=function(selector, getConfimValue,massege){
    return {
      selector : selector,
      test: function (value){
        return value ===getConfimValue() ? undefined :  massege ||'gia tri nhap vao khong dung'
      }
    }
  }
  

  // xu ly login
  var userAPI ='http://localhost:3000/users';
  document.getElementById("formLogin").onsubmit = function(e) {
    e.preventDefault();
  
    const userEmail = document.querySelector('#login-email').value.trim();
    const password = document.querySelector('#login-password').value.trim();
    const layoutAdmin = document.querySelector('.layout');
    const layoutHome = document.querySelector('.home_page')
    const elementFromUser = document.querySelector('.auth-wrapper');
  
    fetch(userAPI)
      .then(function(response){
        return response.json();
      })
      .then(users => {
        console.log(users)
        const user = users.find(u => 
          u.email === userEmail && u.password === password);
  
        if (user) {
          // Đăng nhập thành công
          alert("Đăng nhập thành công!");

          localStorage.setItem('isLogin', 'true');
          localStorage.setItem('role', 'admin');

          layoutAdmin.classList.remove('active__page')
          layoutHome.classList.add('active__page')
          elementFromUser.classList.add('auth-wrapper--active')
        } else {
          alert("Sai tên đăng nhập hoặc mật khẩu!");
        }
      });
  }
  window.onload = function () {
    const isLogin = localStorage.getItem('isLogin');
  
    const layoutAdmin = document.querySelector('.layout');
    const layoutHome = document.querySelector('.home_page');
  
    if (isLogin === 'true') {
      // đang đăng nhập → vào admin
      layoutAdmin.classList.remove('active__page');
      layoutHome.classList.add('active__page');
    } else {
      // chưa đăng nhập → về home
      layoutHome.classList.remove('active__page');
      layoutAdmin.classList.add('active__page');
    }
  };
  const btnLogout = document.querySelector('.sidebar__logout')
  btnLogout.onclick = function () {
    localStorage.removeItem('isLogin');
    localStorage.removeItem('role');
  
    location.reload(); // quay về trang chủ
  };
  