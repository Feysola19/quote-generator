const quotes =[
    {
        quote:"I can accept failure, everyone fails at something. But I can't accept not trying.",
        author:"Micheal Jordan"
    },
    {
        quote:"You can't win unless you learn how to lose.",
        author: "Kareem Abdul-Jabbar"
    },
    {
        quote:"I've missed more than 9,000 shots in my career. I've lost almost 300 games.",
        author:"Michael Jordan"
    },
    {
        quote:"Great things come from hard work and perseverance. No excuses." ,
        author: "Kobe Bryant"
    },
    {
        quote:"The only way to prove you are a good sport is to lose." ,
        author: "Ernie Banks"
    },
    {
        quote:"I think the thing about that was I was always willing to work; I was not the tallest or the most talented.",
        author:"Magic Johnson"
    },
    {
        quote:"Ask not what your teammates can do for you. Ask what you can do for your teammates.",
        author:"Magic Johnson"
    },
    {
        quote:"Talent wins games, but teamwork and intelligence win championships." ,
        author:"Michael Jordan"
    },
    {
        quote:"I shoot every shot I take with the intention of it going in.",
        author:"Stephen Curry"
    }
]
const quoteBtn = document.getElementById("quote-btn")
const quoteDisplay = document.getElementById("quote-display")

function generateQuote(){
    const quoteField = Math.floor(Math.random() * quotes.length)
    const randomQuotes = quotes[quoteField]

    quoteDisplay.innerHTML = `
    <p>"${randomQuotes.quote}"</p>
    <span>— ${randomQuotes.author}</span>
`
}

quoteBtn.addEventListener('click', function(){
    generateQuote()
})

generateQuote()
