var para = document.querySelectorAll(".ellipsis");

for (var i = 0; i < para.length; i++) {
  var paraTxt = para[i].innerHTML;

  if (paraTxt.length > 200) {

    var newPara = document.createElement("p"); //create new paragraph element
    newPara.className = "ellipsis-trunc";
    var newParaTxt = document.createTextNode(paraTxt.substring(0, 200) + "...");
    //create new text node

    newPara.appendChild(newParaTxt); //bind new text node to new element
    para[i].replaceWith(newPara);

  } else {
    console.log("I've got nothing");
  }

}

$(document).ready(function () {
  let currentIndex = 0;
  const totalItems = $('.content-list-item').length;

  $('.arrow').on('click', function () {
    // Hide the current item
    $('.content-list-item').eq(currentIndex).removeClass('active');

    // Increment the index or reset to 0 if at the end
    currentIndex = (currentIndex + 1) % totalItems;

    // Show the next item
    $('.content-list-item').eq(currentIndex).addClass('active');

    // Change the image on the left side
    var imageUrl = $('.content-list-item.active').data('image');
    $('#image').attr('src', imageUrl);
  });
});