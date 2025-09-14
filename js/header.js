document.getElementById('header-menu-button').addEventListener('click',() => {
    toggleHeader();
})

document.querySelectorAll('.header-menu-item').forEach(item => {
    item.addEventListener('click',() => {
        toggleHeader();
    })
})
function toggleHeader() {
    if(document.getElementById('header-menu').style.display === '') {
        document.getElementById('header-menu').style.display = 'block';
        document.getElementById('header-menu-button').innerHTML = '×';
    } else {
        document.getElementById('header-menu').style.display = '';
        document.getElementById('header-menu-button').innerHTML = '≡';
    }
}