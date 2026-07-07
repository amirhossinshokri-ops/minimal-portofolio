const btn=document.querySelector('.nav__btn')
const btn_line=document.querySelector ('.nav__btn__line')
const menu=document.querySelector ('.menu')
const header_cover=document.querySelector ('.cover')
const resume_list_items=document.querySelectorAll('.resume_list__item')
const portfolio_items=document.querySelectorAll('.portfolio__item')
const menuItem=document.querySelectorAll(".menu__item")
const sections=document.querySelectorAll(" main > section")
let ElementId,SectionId,target=null;


// hambergur menu

btn.addEventListener('click',closebtn)

function closebtn(){

    btn_line.classList.toggle('active')
    menu.classList.toggle('active')
    header_cover.classList.toggle('active')

}

// random function
function rmClass(activeClass){
document.querySelector(`.${activeClass}`).classList.remove(activeClass)
}


// event listeners adding classes

navigation_transition_tab(resume_list_items,"resume_list__item--modif","show")
navigation_transition_tab(portfolio_items,"portfolio__item--modif","portofolio__content--modif")

function navigation_transition_tab (listitems,liActiveClass,contentActiveClass){

listitems.forEach(item => {

item.addEventListener('click',()=>{
ElementId=item.dataset.contentid

rmClass(liActiveClass)
rmClass(contentActiveClass)

  item.classList.add(liActiveClass)
document.getElementById(ElementId).classList.add(contentActiveClass)


})    
    
});

}

// nav bar action

   



menuItem.forEach((item)=>{ 

item.addEventListener("click",(e)=>{
    e.preventDefault()
rmClass("menu__item--modif")
item.classList.add("menu__item--modif")
SectionId=item.dataset.section

target=document.querySelector(`.${SectionId}`).offsetTop

window.scrollTo({
    top:target-130,
behavior:"smooth"

}
)

})





})




// IntersectionObserver
const observer = new IntersectionObserver((entries)=>{
entries.forEach((entrie)=>{
if(entrie.isIntersecting){
     document.querySelector(`.menu__item[data-section=${entrie.target.className}]` ).classList.add("menu__item--modif");      
    

    
}else{
     document.querySelector(`.menu__item[data-section=${entrie.target.className}]` ).classList.remove("menu__item--modif");      

}

})


}, {threshold:.25});


sections.forEach((section)=>{

    observer.observe(section)
})

// slider


const swiper = new Swiper('.swiper', {
  slidesPerView: 1,
  spaceBetween: 10,

   autoplay: {
    delay: 5500,
  },
    pagination: {
    el: '.swiper-pagination',
  },

  breakpoints:{

    
768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
   
  }

})
