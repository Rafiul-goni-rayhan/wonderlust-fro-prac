1-   npx create-next-app@latest
2-   What is your project named? ... wanderlust
√ Would you like to use the recommended Next.js defaults? » No, customize settings
√ Would you like to use TypeScript? ... No / Yes
√ Which linter would you like to use? » ESLint
√ Would you like to use React Compiler? ... No / Yes
√ Would you like to use Tailwind CSS? ... No / Yes
√ Would you like your code inside a `src/` directory? ... No / Yes
√ Would you like to use App Router? (recommended) ... No / Yes
√ Would you like to customize the import alias (`@/*` by default)? ... No / Yes
√ Would you like to include AGENTS.md to guide coding agents to write up-to-date Next.js code? ... No / Yes


server site er jonno 
3 new folder e giye     npm init -y
4-npm i express dotenv
5-make file index.js
6-nodemon index.js diye run korate hobe  , agee nodemon install kore rakhte hobbe 
 7- mongodb te jau srv connect koro  



8) public folder e assets rakhte hobe 
9)install hero ui:----------------
npm i @heroui/styles @heroui/react
set css:@import "tailwindcss";
@import "@heroui/styles"; 
10)create navbar :----------------





----------mongodb
11)backend e mongodb run kora 
12)backand e srv string dewa ,net and access theke pass ar name role dewa 
13)srv er full code paste kora 
14) jodi problem kore tahole const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
eita index.js er upore dewa 
15)env te uri ar port sorau ar process.env diye index e likho  .erpor index e import koro - const dotenv=require('dotenv')
dotenv.config() 
ei porjonto front/backend complete ------------------------------

16)  dynamic vhabe  place add korbo
app>add-destination>page.jsx eikhane onsubmit function add korte hobe .eikhan theke data backend e pathabo .pore backend  database e pathabe 
eikhane cros error asbe oita thik korte hobe 
backend e install koro  -   npm i cors     
import koro-const cors=require("cors");
call koro -    app.use(cors())
express er permission -    app.use(express.json())
backend 2 ---------------------------------
17--add kora list e thaka destination dekhanor jonno page banabo

app.get('/destination',async(req,res)=>{
    const result=await destinationCollection.find().toArray()
    res.json(result);
})
ekhon http://localhost:5000/destination e gele data base e thaka datas show korbe 
----------------------------------------------------------------------------------------------------------
18- destination page er front end e giye api call kora 
const DestinationPage = async() => {
    //api call kortechi backend theke sob destination data niye asbo jeta database e save ache.
    const res=await fetch('http://localhost:5000/destination')
    const destinations=await res.json()
    console.log(destinations)
//----------------------------------------------------------------------------------------------------------------
19 - destination er data dekhanaor jonno ekta component e destinationCard banate pari ar page e import korte pari 
eikhon photos 
eibar image niye error dekhabe eita solve korte next.config.mjs e edit kore permission dite hobe 
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "***",
      },   
    ]
  }
};
export default nextConfig;
eita add korte hobe
20) ekhon dynamic vhabe ekta destination e duke seta book korar jonno dynamic destinationDetailes page banabo app>destination page er moddhei

21) backend e giye api banabo -------------------------------------------------------------

//3-21 eikhane frontend theke ekta id pathabo ar se match kore oitar data backend theke dibe 
app.get("/destination/:id",async(req,res)=>{
    const {id}=req.params
    const result=await destinationCollection.findOne({_id:new ObjectId(id)})
    res.json(result)
})
eipor frontend e jabo sekhane 
const DestinationDetailesPage = async ({params}) => {
    const{id} =await params
    const res=await fetch(`http://localhost:5000/destination/${id}`)
    const destination=await res.json()
    console.log(destination)
-----------------------------------------------------
22 ) eibar amar single je destination mane detailes dekhar  page ta dekhacchi oitake edit korar jonno kaj korbo 
[id] er eikhane ekta edit modal dew(modal nilei button hoye jabe )
ar components e ekta editmodal banau 
23) eibar patch api banau backand e edit korar jonno 
24) 5- delete korar jonno ekta router banabo 













echo "# wonderlust-fro-prac" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Rafiul-goni-rayhan/wonderlust-fro-prac.git
git push -u origin main