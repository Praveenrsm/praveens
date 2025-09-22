const net = new brain.NeuralNetwork({
    inputSize: 2,
    hiddenLayers: [4, 5, 6],
    outputSize: 5
    
});

net.train([
    {
        input: [0, 0],
        output: [0]
    },
    {
        input: [1, 0],
        output: [1]
    },
    {
        input: [0, 1],
        output: [1]
    },
    {
        input: [1, 1],
        output: [0]
    },
])

const diagram = document.getElementById('diagram');
diagram.innerHTML = brain.utilities.toSVG(net);

console.log(net.run([0,0]))



// const net = new brain.NeuralNetwork();

// const data = [{"input":{"r":1,"g":1,"b":1},"output":[0]},{"input":{"r":0,"g":0,"b":0},"output":[1]},{"input":{"r":0.11215615458300654,"g":0.4345810421989882,"b":0.29157760428300306},"output":[1]},{"input":{"r":0.8960032167451932,"g":0.5673737819226711,"b":0.3073108470794743},"output":[0]},{"input":{"r":0.13972425289122836,"g":0.10899227416990598,"b":0.6471218604342981},"output":[1]},{"input":{"r":0.2823218060826719,"g":0.9642800219380804,"b":0.7425676586672598},"output":[0]},{"input":{"r":0.6355786223257928,"g":0.2722530780006529,"b":0.306730349320259},"output":[1]},{"input":{"r":0.3701947135606414,"g":0.9150778027296,"b":0.08633776130952509},"output":[0]},{"input":{"r":0.20263514645768776,"g":0.31473403672797573,"b":0.5375298163093096},"output":[1]},{"input":{"r":0.1039588170033462,"g":0.6809182452678305,"b":0.18368752104990815},"output":[1]},{"input":{"r":0.008442463119570975,"g":0.07650199473363872,"b":0.8632833718961608},"output":[1]},{"input":{"r":0.990564131644497,"g":0.09775569735788259,"b":0.34236129523122283},"output":[1]},{"input":{"r":0.8877969597905848,"g":0.5549530065389376,"b":0.5868666150692712},"output":[0]},{"input":{"r":0.8460433188515863,"g":0.8298279767715551,"b":0.40874938869474564},"output":[0]},{"input":{"r":0.5974711348532635,"g":0.459377231909155,"b":0.7431350142361403},"output":[0]}]

// net.train(data)

// const colorEle = document.getElementById('color')
// const guessEle = document.getElementById('guess')
// const whiteButton = document.getElementById('white-button')
// const blackButton = document.getElementById('black-button')
// const printButton = document.getElementById('print-button')
// let color
// setRandomColor()

// whiteButton.addEventListener('click', () => {
//     chooseColor(1)
// })

// blackButton.addEventListener('click', () => {
//     chooseColor(0)
// })

// printButton.addEventListener('click', print)

// function print() {
//     console.log(JSON.stringify(data))
// }

// function chooseColor(value) {
//     data.push({
//         input: color,
//         output: [value]
//     })
//     setRandomColor()
// }

// function setRandomColor() {
//     color = {
//         r: Math.random(),
//         g: Math.random(),
//         b: Math.random()
//     }
//     const guess = net.run(color)[0]
//     guessEle.style.color = guess > .5 ? '#FFF' : '#000'
//     colorEle.style.backgroundColor = `rgba(${color.r * 255}, ${color.g * 255}, ${color.b * 255})`
// }

// console.log(net.run({r:0,g:1,b:0}));