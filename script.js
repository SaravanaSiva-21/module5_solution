(function (global) {

var dc = {};

var homeHtmlUrl = "snippets/home-snippet.html";
var allCategoriesUrl = "https://davids-restaurant.herokuapp.com/categories.json";
var categoriesTitleHtml = "snippets/categories-title-snippet.html";
var categoryHtml = "snippets/category-snippet.html";
var menuItemsUrl = "https://davids-restaurant.herokuapp.com/menu_items.json?category=";
var menuItemsTitleHtml = "snippets/menu-items-title.html";
var menuItemHtml = "snippets/menu-item.html";

// Convenience function for inserting innerHTML for 'select'
var insertHtml = function (selector, html) {
  var targetElem = document.querySelector(selector);
  targetElem.innerHTML = html;
};

// Show loading icon inside element identified by 'selector'.
var showLoading = function (selector) {
  var html = "<div class='text-center'>";
  html += "<img src='images/ajax-loader.gif'></div>";
  insertHtml(selector, html);
};

// Return substitute of '{{propName}}'
// with propValue in given 'string'
var insertProperty = function (string, propName, propValue) {
  var propToReplace = "{{" + propName + "}}";
  string = string.replace(new RegExp(propToReplace, "g"), propValue);
  return string;
};

// --------------------- ASSIGNMENT 5 CODE ---------------------

// STEP 0: On page load, (before snippets or anything else)
// load the categories from the server and then build home page
document.addEventListener("DOMContentLoaded", function (event) {
  showLoading("#main-content");
  $ajaxUtils.sendGetRequest(allCategoriesUrl, buildAndShowHomeHTML, true);
});

// STEP 1: Helper function to choose a random category
function chooseRandomCategory(categories) {
  var randomIndex = Math.floor(Math.random() * categories.length);
  return categories[randomIndex];
}

// STEP 2 & 3: Build and show home page HTML with random category short_name
function buildAndShowHomeHTML(categories) {
  // Pick a random category object
  var randomCategory = chooseRandomCategory(categories);
  var randomShortName = randomCategory.short_name;

  // Get the home snippet
  $ajaxUtils.sendGetRequest(homeHtmlUrl, function (homeHtml) {
    // Replace {{randomCategoryShortName}} with the actual value (with quotes)
    var homeHtmlWithRandom = insertProperty(
      homeHtml,
      "randomCategoryShortName",
      "'" + randomShortName + "'"
    );

    // Insert the final HTML into #main-content
    insertHtml("#main-content", homeHtmlWithRandom);
  }, false);
}

// ------------------- END ASSIGNMENT 5 CODE ------------------

// Keep the rest of the code (from module 4) intact for loading menu categories/items
// $dc.loadMenuCategories, $dc.loadMenuItems, etc.
// Don’t remove or edit those functions — they’re already correct.

global.$dc = dc;

})(window);