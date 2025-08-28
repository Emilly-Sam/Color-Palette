
const generateBtn = document.querySelector('.btn-gen')
const paletteContainer = document.querySelector('.palette-container')


function showCopySucess(element){
    element.classList.remove('far','fa-copy')
    element.classList.add('fas','fa-check')
    element.style.color = '#660f24';

    setTimeout(() => {
        element.classList.remove('fas','fa-check')
    element.classList.add('far','fa-copy')
    element.style.color = '#808080';
    },1000);
}

function generateRandomColor(){
    const letters = '0123456789ABCDEF'
    let color = '#'

    for (let i=0;i<6;i++){
        const randomIndex = Math.floor(Math.random()*16)
        color += letters[randomIndex]
    }
    return color
}

function updatePalette(){
    const colorBoxes = document.querySelectorAll('.color-box')

    colorBoxes.forEach(box => {
        const colorDiv = box.querySelector('.color')
        const hexValue = box.querySelector('.hex-value')


        const newColor = generateRandomColor()

        colorDiv.style.backgroundColor = newColor
        hexValue.textContent = newColor
           })
}

generateBtn.addEventListener('click', updatePalette);

paletteContainer.addEventListener('click', function(e){
    if(e.target.classList.contains('hex-value')){
        const hexValue = e.target.textContent
        const icon = e.target.nextElementSibling

        navigator.clipboard.writeText(hexValue).then(()=>showCopySucess(icon))
            .catch(err => console.log(err))

    }else if (e.target.classList.contains('color')){
        const hexValue = e.target.nextElementSibling.querySelector('.hex-value').textContent

        navigator.clipboard.writeText(hexValue).then(()=>showCopySucess(icon)).catch(err => console.log(err))

        const icon = e.target.nextElementSibling.querySelector('.copy-btn')
        
    }else if (e.target.classList.contains('copy-btn')){
        const hexValue = e.target.previousElementSibling.textContent;
        const icon = e.target
        

        navigator.clipboard.writeText(hexValue).then(()=>showCopySucess(icon)).catch(err => console.log(err))}
})
