document.getElementById('order-button').addEventListener('click',()=>{
    toggleModal();
})
document.getElementById('modal-close-button').addEventListener('click',()=>{
    toggleModal();
})
function toggleModal() {
    if(document.getElementById('modal').style.display === '') {
        document.getElementById('modal').style.display = 'block';
        document.querySelector('body').style.overflow = 'hidden';
    } else {
        document.getElementById('modal').style.display = '';
        document.querySelector('body').style.overflow = '';
    }
}