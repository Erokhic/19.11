
let formR = document.querySelector('.form1')
let formA = document.querySelector('.form2')
let formRContainer = document.querySelector('.form1-container')
let formAContainer = document.querySelector('.form2-container')

let name = document.querySelector('.name')

let login = document.querySelector('.login')

let password = document.querySelector('.password')

let loginA = document.querySelector('.login-A')
let passwordA = document.querySelector('.password-A')

let btnR = document.querySelector('.btn-FormR')
let btnA = document.querySelector('.btn-FormA')

let text = document.querySelector('.text')

let btn = document.querySelector('.btn')



// let quizContainer = document.getElementById('quiz-container')

// let questionContainer = document.getElementById('question-container')

// let question = document.getElementById('question')
// let options = document.getElementById('options')

// let nextBtn = document.getElementById('nextBtn')
// let resultContainer = document.getElementById('result-container')
// let score = document.getElementById('score')
// let restartBtn = document.getElementById('restart-btn')


formAContainer.style.display = 'none'
btn.style.display = 'none'


const students = []

function registration() {
    if (!name.value || !login.value || !password.value) {
        alert('заполните все поля')
    } else if (password.value.length < 6) {

       alert("Пароль должен содержать не менее 6 символов.");
    } else{ const student = {
            name: name.value,
            login: login.value,
            password: password.value
        }
        students.push(student)
        localStorage.getItem('studentt', JSON.stringify('student'))
        localStorage.getItem('studentss', JSON.stringify('students'))

        console.log(students);
        alert('Вы зарегистрированны!')
        formRContainer.style.display = 'none'

        formAContainer.style.display = ''
    }

    // return {
    //     name,
    //     login,
    //     password
    // }
}

btnR.addEventListener('click', (e) => {
    e.preventDefault()
    registration()
  loginA.value = ''
  passwordA.value = ''
})




function autoregistration() {

if (!loginA.value || !passwordA.value) {
        alert('заполните все поля')
    }else{
        let userFound = students.find(element => element.login === loginA.value && element.password === passwordA.value)
   if (userFound) {
    text.textContent = 'Добрый день , ' + name.value
     formAContainer.style.display = 'none' 
   } else{
    alert ('Пользователь не найден')
    alert ('Пройдите регистрацию')
      formAContainer.style.display = 'none'
                formRContainer.style.display = ''
                name.value = ''
                login.value = ''
                password.value = ''
   }

    }



    // if (!loginA.value || !passwordA.value) {
    //     alert('заполните все поля')
    // } else {
    //     for (let i = 0; i < students.length; i++) {
    //         if (loginA.value === students[i].login && passwordA.value === students[i].password) {
    //             text.textContent = 'Добрый день , ' + name.value
    //             formAContainer.style.display = 'none'   

    //         } else {
    //             alert('Не верный логин и пароль!')
    //             text.textContent = 'Пройдите регистрацию'
    //             formAContainer.style.display = 'none'
    //             formRContainer.style.display = ''
    //             name.value = ''
    //             login.value = ''
    //             password.value = ''

    //         }
    //     }
    // }
    // return {
    //     btn,
    //     loginA,
    //     passwordA
    // }

}



btnA.addEventListener('click', (e) => {
    e.preventDefault()
    autoregistration()
})




resultContainer.style.display = 'none'

let questions = [
    {
        id: 1,
        question: "сколько будет 5+5?",
        options: ["4", "7", "10", "15"],
        correctAnswer: 2 // индекс правильного ответа
    },


    {
        id: 2,
        question: "Что из этого имя?",
        options: ["Абрикос", "Алиса", "Кот", "кровать"],
        correctAnswer: 1 // индекс правильного ответа
    },

    {
        id: 3,
        question: "Что из этого фрукт?",
        options: ["банан", "зверь", "шоколад", "Антон"],
        correctAnswer: 0 // индекс правильного ответа
    },
]

let nowQuestion = 0
let userAnswers = [];

function startQuiz() {
    questions.sort(()=> Math.random())

}

function showQuestion() {

    const q = questions[nowQuestion]
    question.textContent = q.question

    answersContainer.innerHTML = ''

    q.options.forEach(option=>{
const optionElement = document.createElement('div')

 let button = document.createElement('button')
    button.textContent  = option.text

button.addEventListener('click', ()=>{

})
optionsContainer.appendChild(optionElement)
    })

}

