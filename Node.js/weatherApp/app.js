import axios from "axios";
import readline from "readline"
import dotenv from "dotenv";
dotenv.config()

const rl= readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
rl.question("Enter City Name:" ,async(city)=>{
const apiKey= process.env.WEATHER_API_KEY
const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=matric`

try {
    const response=await  axios.get(url)
    console.log(response.data)
    console.log(`Current Temperature in ${city} is ${response.data.main.temp} C`)
    console.log(`Current Weather Description  of ${response.data.name} is ${response?.data?.weather[0]?.description} `)
    
} catch (error) {
    console.log("ERROR FETCHING FOR WEATHER : ",error.message)
}
finally{
    rl.close()
}
})