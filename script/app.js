const btn=document.querySelector('.nav__btn')
const btn_line=document.querySelector ('.nav__btn__line')
const menu=document.querySelector ('.menu')
const header_cover=document.querySelector ('.cover')
const resume_list_items=document.querySelectorAll('.resume_list__item')
const portfolio_items=document.querySelectorAll('.portfolio__item')
const menuItems=document.querySelectorAll('.menu__item')
const sections = document.querySelectorAll("main > section");
let ElementId=null;




btn.addEventListener('click',closebtn)

function closebtn(){

    btn_line.classList.toggle('active')
    menu.classList.toggle('active')
    header_cover.classList.toggle('active')

}

function rmClass(activeClass){
document.querySelector(`.${activeClass}`).classList.remove(activeClass)
}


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


// // Intersection Observer
const observer = new IntersectionObserver(observerHandler, {rootMargin:"-50% 0px -50% 0px"});
function observerHandler(allSections) {
    allSections.map(section => {
      
      let sectionClassName = section.target.className;
      
      let sectionMenuItem = document.querySelector(`.menu__item[data-section=${sectionClassName}]`);

        if (section.isIntersecting) {
            sectionMenuItem.classList.add("menu__item--modif");
        } else {
            sectionMenuItem.classList.remove("menu__item--modif");
        }
    })
}

// loop
 
sections.forEach(section => {
    observer.observe(section);
})




menuItems.forEach(item => {
    item.addEventListener("click", function (e) {
        e.preventDefault();
closebtn()        
        rmClass('menu__item--modif');
        item.classList.add("menu__item--modif");

        let sectionClass = item.getAttribute("data-section");
        let sectionOffsetTop = document.querySelector(`.${sectionClass}`).offsetTop;

        window.scrollTo({
            top: sectionOffsetTop - 130,
            behavior: "smooth"
        });
    })
})




