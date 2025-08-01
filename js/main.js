$(document).ready(function(){
    getMeals('');
});

jQuery(function(){
  $('.loading').fadeOut(1000 , function(){
    $('body').css({overflow:'auto'})
  })
})

function displayMeals(arr, targetId = 'meals') {
    let cartona = '';
    for (let i = 0; i < arr.length; i++) {
        cartona += `
            <div class="col-md-3">
                <div class="card meal-card" data-id="${arr[i].idMeal}" style="cursor: pointer;">
                    <img src="${arr[i].strMealThumb}" class="card-img w-100" alt="">
                    <div class="card-body">
                        <h5>${arr[i].strMeal}</h5>
                    </div>
                </div>
            </div>
        `;
    }
    document.getElementById(targetId).innerHTML = cartona;

    $(`#${targetId} .meal-card`).on('click', function () {
        let mealID = $(this).data('id');
        getMealDetails(mealID);
    });
}

function displayMealDetails(meal) {
    let ingredients = '';
    for (let i = 1; i <= 20; i++) {
        let ing = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ing && ing.trim() !== '') {
            ingredients += `<li>${measure} ${ing}</li>`;
        }
    }

    let detailsHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" class="w-50 mb-3">
        <p><strong>Category:</strong> ${meal.strCategory}</p>
        <p><strong>Area:</strong> ${meal.strArea}</p>
        <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
        <h4>Ingredients:</h4>
        <ul>${ingredients}</ul>
        <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">Watch on YouTube</a>
    `;

    $('#homeMeals, #categoryMeals, #searchSection, #areaSection, #ingredientsSection, #contactSection').addClass('d-none');
    $('#DetailsSection').removeClass('d-none').html(detailsHTML);
}
function displayMeals(arr, targetId = 'meals') {
  
  let cartona = '';
  for (let i = 0; i < arr.length; i++) {
    cartona += `
      <div class="col-md-3">
        <div class="card meal-card" data-id="${arr[i].idMeal}">
          <img src="${arr[i].strMealThumb}" class="card-img w-100" alt="">
          <div class="card-body">
            <h5>${arr[i].strMeal}</h5>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById(targetId).innerHTML = cartona;

  $(`#${targetId} .meal-card`).on('click', function () {
    let mealID = $(this).data('id');
    getMealDetails(mealID);
  });
}




const textBoxWidth = $('.upper').innerWidth();
let isShow = false;
const sideMenu = $('.sideMenu');
const openButton = $('.open');
const menuItems = $('.sideMenu ul li');
const mainContent = $('body'); 

sideMenu.css({ left: `-${textBoxWidth}px` }, 0); 

openButton.on('click', function() {
  if (isShow) {
    sideMenu.animate({ left: `0px` }, 500);
    menuItems.addClass('show');
    openButton.find('i').removeClass('fa-align-justify').addClass('fa-xmark fa-2x');
    isShow = false;
  } else {
    sideMenu.animate({ left: `-${textBoxWidth}px` }, 500);
    menuItems.removeClass('show');
    openButton.find('i').removeClass('fa-xmark').addClass('fa-align-justify fa-2x');
    isShow = true;
  }
});

mainContent.on('click', function(event) {
  if (!$(event.target).closest('.sideMenu').length && !$(event.target).closest('.open').length && !isShow) {
    sideMenu.animate({ left: `-${textBoxWidth}px` }, 500);
    menuItems.removeClass('show');
    openButton.find('i').removeClass('fa-xmark').addClass('fa-align-justify fa-2x');
    isShow = true;
  }
});

$('.sideMenu ul li a').on('click', function() {
  sideMenu.animate({ left: `-${textBoxWidth}px` }, 500);
  menuItems.removeClass('show');
  openButton.find('i').removeClass('fa-xmark').addClass('fa-align-justify fa-2x');
  isShow = true;
});



// //////////////////////////////////////////////////////////////////
// Search:-
$('a:contains("Search")').on('click', function () {
  $('#searchSection').removeClass('d-none');
  $('#homeMeals, #categoryMeals, #areaSection, #ingredientsSection, #contactSection, #DetailsSection').addClass('d-none');
});


$('#searchByName').on('keyup', function () {
  let name = $(this).val();
  getMeals(name, 'searchResults');
});

$('#searchByLetter').on('keyup', function () {
  let letter = $(this).val();
  if (letter.length === 1) {
    getMealsByLetter(letter, 'searchResults');
  }
});


async function getMeals(searchName, target = 'meals') {
  $('.loading').fadeIn(1000)
  let x = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchName}`);
  if (x.ok) {
    let data = await x.json();
    displayMeals(data.meals || [], target);
  }
  $('.loading').fadeOut(1000)
}


async function getMealsByLetter(letter, target = 'meals') {
  $('.loading').fadeIn(1000)
  let x = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
  if (x.ok) {
    let data = await x.json();
    displayMeals(data.meals || [], target);
  }
  $('.loading').fadeOut(1000)

}
async function getMealDetails(mealID) {
   $('.loading').fadeIn(1000)
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`);
  if (res.ok) {
    let data = await res.json();
    displayMealDetails(data.meals[0]);
  }
   $('.loading').fadeOut(1000)
}




// --------------------------- Categories ---------------------------
$('a:contains("Categories")').on('click', function () {
  $('#searchSection, #categoryMeals, #areaSection, #ingredientsSection, #contactSection, #detailsSection, #homeMeals').addClass('d-none');
  $('#categoriesSection').removeClass('d-none');
  
  getCategories();
});

async function getCategories() {
     $('.loading').fadeIn(1000)
  let x = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
  if (x.ok) {
    let data = await x.json();
    displaygetCategories(data.categories);
  }
      $('.loading').fadeOut(1000)
}

function displaygetCategories(arr) {
  let cartona = '';
  for (let i = 0; i < arr.length; i++) {
    cartona += `
      <div class="col-md-3">
    <div class="card category-card" data-category="${arr[i].strCategory}">
          <img src="${arr[i].strCategoryThumb}" class="card-img w-100 bg-black" alt="">
          <div class="card-body d-flex flex-column text-center">
            <h5>${arr[i].strCategory}</h5>
            <p>${arr[i].strCategoryDescription.split('', 70).join('')}</p>
          </div>
        </div>
      </div>
    `;
  }

  $('#categoriesSection').html(cartona);

 $('.category-card').on('click', function () {
  let categoryData = $(this).data('category');
  getMealsByCategory(categoryData); 
});


}

// --------------------------- Meals by Category ---------------------------
async function getMealsByCategory(category) {
   $('.loading').fadeIn(1000)
  let x = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  if (x.ok) {
    let data = await x.json();
    displayCategoryMeals(data.meals);
  }
   $('.loading').fadeOut(1000)
}

function displayCategoryMeals(arr) {
  let cartona = '';
  for (let i = 0; i < arr.length; i++) {
    cartona += `
      <div class="col-md-3">
        <div class="card meal-card" data-id="${arr[i].idMeal}">
          <img src="${arr[i].strMealThumb}" class="card-img w-100 bg-black" alt="">
          <div class="card-body text-center">
            <h5>${arr[i].strMeal}</h5>
          </div>
        </div>
      </div>
    `;
  }

  $('#searchSection, #homeMeals, #categoriesSection, #areaSection, #ingredientsSection, #contactSection, #detailsSection').addClass('d-none');
  $('#categoryMeals').removeClass('d-none').html(cartona);

  $('.meal-card').on('click', function () {
    const mealID = $(this).data('id');
    getMealDetails(mealID);
  });
}

// --------------------------- Meal Details ---------------------------
async function getMealDetails(id) {
   $('.loading').fadeIn(1000)
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  if (res.ok) {
    let data = await res.json();
    displayMealDetails(data.meals[0]);
  }
   $('.loading').fadeOut(1000)
}
function displayMealDetails(meal) {
  let ingredients = '';
  for (let i = 1; i <= 20; i++) {
    let ing = meal[`strIngredient${i}`];
    let measure = meal[`strMeasure${i}`];
    if (ing && ing.trim() !== '') {
      ingredients += `<span class="badge bg-info text-dark m-1 p-2">${measure} ${ing}</span>`;
    }
  }

  let tags = '';
  if (meal.strTags) {
    let tagsArr = meal.strTags.split(',');
    for (let tag of tagsArr) {
      tags += `<span class="badge bg-warning text-dark m-1 p-2">${tag}</span>`;
    }
  }

  let detailsHTML = `
   <div class="container">
       <div class="row text-white align-items-center ">
       
      <div class="col-md-4">
        <img src="${meal.strMealThumb}" class="w-100 rounded mb-3" alt="${meal.strMeal}">
        <h3 class="text-center" style="color: #fbc911">${meal.strMeal}</h3>
      </div>
      <div class="col-md-8">
        <h2 class="mt-4" style="color: #fbc911">Instructions</h2>
        <p>${meal.strInstructions}</p>
        <p ><strong style="color: #fbc911">Area:</strong> ${meal.strArea}</p>
        <p><strong style="color: #fbc911">Category:</strong> ${meal.strCategory}</p>
        <h4 style="color: #fbc911">Recipes:</h4>
        <div class="mb-3">${ingredients}</div>
        <h4 style="color: #fbc911">Tags:</h4>
        <div class="mb-3">${tags || '<span class="text-muted">No Tags</span>'}</div>
        <a href="${meal.strSource}" target="_blank" class="btn btn-success me-2">Source</a>
        <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">Youtube</a>
      </div>
    </div>
    </div>
  `;

  $('#homeMeals, #categoryMeals, #categoriesSection, #areaSection, #ingredientsSection').addClass('d-none');
  $('#detailsSection').removeClass('d-none').html(detailsHTML);
}



// --------------------------- Area ---------------------------

$('a:contains("Area")').on('click' ,function(){
    $('#searchSection, #categoryMeals, #categorySection, #ingredientsSection, #contactSection, #detailsSection, #homeMeals').addClass('d-none');
    $('#areaSection').removeClass('d-none');
    getArea();
})

async function getArea() {
   $('.loading').fadeIn(1000)
  let x = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
  if (x.ok) {
    let data = await x.json();
    displaygetArea(data.meals);
  }
   $('.loading').fadeOut(1000)
}

function displaygetArea(arr) {
  let cartona = '';
  for (let i = 0; i < arr.length; i++) {
    cartona += `
     <div class="col-md-3 text-center text-white area-card" data-area="${arr[i].strArea}">
        <i class="fa-solid fa-house-laptop fa-3x mb-2 text-white"></i>
        <h5>${arr[i].strArea}</h5>
      </div>
    `;
  }

  $('#areaSection').html(cartona);

 $('.area-card').on('click', function () {
  let areaData = $(this).data('area');
  getMealsByArea(areaData); 
});
}

async function getMealsByArea(area) {
   $('.loading').fadeIn(1000)
  let x = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
  if (x.ok) {
    let data = await x.json();
    displayCategoryMeals(data.meals); 
  }
   $('.loading').fadeOut(1000)
}


// --------------------------- Ingredients ---------------------------
$('a:contains("Ingredients")').on('click', function () {
    $('#searchSection, #categoryMeals, #categorySection, #areaSection, #contactSection, #detailsSection, #homeMeals').addClass('d-none');
    $('#ingredientsSection').removeClass('d-none');
    getIngredients();
});


async function getIngredients() {
   $('.loading').fadeIn(1000)
  let x = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
  if (x.ok) {
    let data = await x.json();
    displayIngredients(data.meals);
  }
   $('.loading').fadeOut(1000)
}


function displayIngredients(arr) {
  let cartona = '';

  let limitedArr = arr.slice(0, 20);

  for (let i = 0; i < limitedArr.length; i++) {
    cartona += `
      <div class="col-md-3 text-center text-white ingredient-card cursor-pointer" data-ingredient="${limitedArr[i].strIngredient}">
        <i class="fa-solid fa-drumstick-bite fa-3x mb-2 text-white"></i>
        <h5>${limitedArr[i].strIngredient}</h5>
        <p>${limitedArr[i].strDescription?.split(' ').slice(0, 10).join(' ') || ''}...</p>
      </div>
    `;
  }

  $('#ingredientsSection').html(cartona);

  $('.ingredient-card').on('click', function () {
    let ingredientData = $(this).data('ingredient');
    $('#ingredientsSection').addClass('d-none');
    $('#categoryMeals').removeClass('d-none');
    getMealsByIngredient(ingredientData);
  });
}



async function getMealsByIngredient(ingredient) {
   $('.loading').fadeIn(1000)
  let x = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
  if (x.ok) {
    let data = await x.json();
    displayCategoryMeals(data.meals); 
  }
   $('.loading').fadeOut(1000)
}


// --------------------------- Contact Us---------------------------


$('a:contains("Contact Us")').on('click', function () {
  $('#searchSection, #categoryMeals, #categorySection, #areaSection,#ingredientsSection, #detailsSection, #homeMeals').addClass('d-none');
  $('#contactSection').removeClass('d-none');
  validateForm();
});


 
    var nameInput = document.getElementById("nameInput");
    var emailInput = document.getElementById("emailInput");
    var phoneInput = document.getElementById("phoneInput");
    var ageInput = document.getElementById("ageInput");
     var passwordInput = document.getElementById("passwordInput");
     var repasswordInput = document.getElementById("repasswordInput");
     var submitBtn = document.getElementById("submitBtn");

   function validationInput(element, msgError) {
    var text = element.value;
    var regex = {
      nameInput: /^[a-zA-Z ]{3,}$/,
      emailInput: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
      phoneInput: /^01[0125][0-9]{8}$/,
      ageInput: /^[1-9][0-9]?$/,
      passwordInput: /^(?=.*[A-Za-z])(?=.*\d).{6,}$/,
      repasswordInput: new RegExp("^" + passwordInput.value + "$")
    };

    let valid = regex[element.id].test(text);
    if (element.id === "ageInput") {
      valid = Number(text) >= 10 && Number(text) <= 100;
    }
    if (element.id === "repasswordInput") {
      valid = text === passwordInput.value;
    }

    if (valid) {
      element.classList.add('is-valid');
      element.classList.remove('is-invalid');
      document.getElementById(msgError).classList.add('d-none');
    } else {
      element.classList.add('is-invalid');
      element.classList.remove('is-valid');
      document.getElementById(msgError).classList.remove('d-none');
    }

    checkAllInputsValid(); // ✅ أهم سطر لتفعيل الزر
    return valid;
  }

  function checkAllInputsValid() {
    if (
      /^[a-zA-Z ]{3,}$/.test(nameInput.value) &&
      /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(emailInput.value) &&
      /^01[0125][0-9]{8}$/.test(phoneInput.value) &&
      Number(ageInput.value) >= 10 &&
      Number(ageInput.value) <= 100 &&
      /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(passwordInput.value) &&
      repasswordInput.value === passwordInput.value
    ) {
      submitBtn.removeAttribute("disabled");
    } else {
      submitBtn.setAttribute("disabled", true);
    }
  }
