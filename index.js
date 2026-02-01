const box = document.getElementById('displayBox')
const btn = document.getElementById('applyBtn')
const input = document.getElementById('userColor')
box.style.backgroundColor = 'red'

btn.addEventListener('click', () => {
    const color = input.value
    box.style.backgroundColor = color
})