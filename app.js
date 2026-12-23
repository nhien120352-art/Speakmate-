<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SpeakMate AI - English Speaking Practice</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f5f7ff;color:#18213b}
header{background:#fff;padding:17px 7%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e7eaf3}
.logo{font-size:23px;font-weight:800;color:#4f46e5}
.logo span{color:#111827}
nav a{margin-left:20px;color:#475569;text-decoration:none;font-size:14px}
.hero{padding:45px 7%;background:linear-gradient(120deg,#e9eaff,#f8faff)}
.hero h1{font-size:38px;margin:8px 0;color:#202957}
.hero p{color:#526078;line-height:1.6}
.tag{color:#5145cd;font-weight:bold;font-size:13px}
.container{max-width:1050px;margin:28px auto;padding:0 18px}
.grid{display:grid;grid-template-columns:1fr 1.5fr;gap:20px}
.card{background:white;border:1px solid #e8eaf2;border-radius:17px;padding:22px;box-shadow:0 5px 20px #2029570b}
h2{font-size:19px;margin-top:0}
label{display:block;margin:15px 0 7px;font-weight:bold;font-size:14px}
select,textarea{width:100%;padding:12px;border:1px solid #dce1ed;border-radius:10px;font-size:15px;background:#fff}
textarea{min-height:120px;resize:vertical}
button{border:0;border-radius:10px;padding:12px 17px;font-weight:bold;cursor:pointer}
.primary{background:#5145cd;color:white}
.secondary{background:#eef0ff;color:#5145cd}
.actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}
.question{font-size:22px;font-weight:bold;line-height:1.5;margin:20px 0}
.hint{background:#f1f3ff;padding:13px;border-radius:10px;color:#454b70;font-size:14px}
.feedback{margin-top:17px;padding:15px;background:#f0fdf4;border-radius:12px;line-height:1.6;display:none}
.stats{display:flex;gap:12px;margin-top:18px}
.stat{flex:1;background:#f5f6ff;border-radius:12px;padding:13px;text-align:center}
.stat strong{display:block;font-size:23px;color:#5145cd}
.small{font-size:12px;color:#718096}
footer{text-align:center;padding:30px;color:#7b8497;font-size:13px}
@media(max-width:700px){.grid{grid-template-columns:1fr}.hero h1{font-size:29px}nav{display:none}}
</style>
</head>
<body>
<header>
  <div class="logo">SpeakMate <span>AI</span></div>
  <nav>
    <a href="#practice">Luyện nói</a>
    <a href="#progress">Tiến trình</a>
  </nav>
</header>

<section class="hero">
  <div class="tag">YOUR AI ENGLISH SPEAKING PARTNER</div>
  <h1>Speak English with Confidence!</h1>
  <p>Luyện nói tiếng Anh mỗi ngày. Tự tin trả lời, cải thiện phát âm<br>
  và học cách diễn đạt tự nhiên hơn.</p>
  <a href="#practice"><button class="primary">Bắt đầu luyện nói →</button></a>
</section>

<main class="container">
<div class="grid">
  <section class="card">
    <h2>🎯 Thiết lập bài luyện tập</h2>
    <label for="level">Trình độ</label>
    <select id="level">
      <option value="A1">A1 – Beginner</option>
      <option value="A2" selected>A2 – Elementary</option>
      <option value="B1">B1 – Intermediate</option>
    </select>

    <label for="topic">Chủ đề</label>
    <select id="topic">
      <option value="Introduction">Self-introduction</option>
      <option value="Family">Family</option>
      <option value="Shopping">Shopping</option>
      <option value="Food">Food</option>
      <option value="Music">Music</option>
      <option value="Free time">Free time</option>
    </select>

    <div class="hint" style="margin-top:20px">
      💡 <b>Mẹo học:</b> Hãy trả lời bằng tiếng Anh từ 1–3 câu. Đừng lo nếu mắc lỗi nhé!
    </div>

    <div class="stats" id="progress">
      <div class="stat"><strong id="count">0</strong><span class="small">Lượt luyện tập</span></div>
      <div class="stat"><strong id="topics">0</strong><span class="small">Chủ đề đã học</span></div>
    </div>
  </section>

  <section class="card" id="practice">
    <div class="tag">SPEAKING PRACTICE</div>
    <h2 id="topicTitle">Self-introduction</h2>
    <div class="question" id="question">What is your name and where are you from?</div>
    <div class="hint" id="translation">Bạn tên là gì và bạn đến từ đâu?</div>

    <label for="answer">Your answer</label>
    <textarea id="answer" placeholder="Type your answer in English here..."></textarea>

    <div class="actions">
      <button class="secondary" id="micBtn" onclick="listen()">🎤 Nói bằng micro</button>
      <button class="primary" onclick="checkAnswer()">Kiểm tra câu trả lời</button>
      <button class="secondary" onclick="nextQuestion()">Câu tiếp theo →</button>
    </div>

    <div class="feedback" id="feedback"></div>
    <p class="small">Phiên bản demo: phản hồi hiện tại là gợi ý mẫu, chưa kết nối Gemini AI.</p>
  </section>
</div>
</main>

<footer>SpeakMate AI · Learn English step by step · 2026</footer>

<script>
const questions = {
 "Introduction":[
  ["What is your name and where are you from?","Bạn tên là gì và bạn đến từ đâu?"],
  ["What do you study at university?","Bạn học ngành gì ở trường đại học?"],
  ["What do you like doing in your free time?","Bạn thích làm gì khi rảnh?"]
 ],
 "Family":[
  ["How many people are there in your family?","Gia đình bạn có bao nhiêu người?"],
  ["Can you describe your family?","Bạn có thể miêu tả gia đình mình không?"],
  ["What do you usually do with your family?","Bạn thường làm gì cùng gia đình?"]
 ],
 "Shopping":[
  ["How often do you go shopping?","Bạn thường đi mua sắm bao lâu một lần?"],
  ["Do you prefer shopping online or in stores?","Bạn thích mua sắm trực tuyến hay tại cửa hàng?"],
  ["What do you usually buy?","Bạn thường mua gì?"]
 ],
 "Food":[
  ["What is your favorite food?","Món ăn yêu thích của bạn là gì?"],
  ["Can you cook?","Bạn có biết nấu ăn không?"],
  ["Do you prefer eating at home or eating out?","Bạn thích ăn ở nhà hay ăn ngoài?"]
 ],
 "Music":[
  ["What kind of music do you like?","Bạn thích thể loại nhạc nào?"],
  ["Who is your favorite singer?","Ca sĩ yêu thích của bạn là ai?"],
  ["How often do you listen to music?","Bạn nghe nhạc thường xuyên thế nào?"]
 ],
 "Free time":[
  ["What do you do in your free time?","Bạn làm gì khi rảnh?"],
  ["Do you like playing sports?","Bạn có thích chơi thể thao không?"],
  ["Who do you usually spend your free time with?","Bạn thường dành thời gian rảnh với ai?"]
 ]
};

let index=0;
let practiced=Number(localStorage.getItem("sm_count")||0);
let completed=JSON.parse(localStorage.getItem("sm_topics")||"[]");
let currentTopic="Introduction";

function updateProgress(){
 document.getElementById("count").textContent=practiced;
 document.getElementById("topics").textContent=completed.length;
}
function showQuestion(){
 currentTopic=document.getElementById("topic").value;
 const list=questions[currentTopic];
 index=index%list.length;
 document.getElementById("topicTitle").textContent=currentTopic;
 document.getElementById("question").textContent=list[index][0];
 document.getElementById("translation").textContent=list[index][1];
 document.getElementById("answer").value="";
 document.getElementById("feedback").style.display="none";
}
document.getElementById("topic").addEventListener("change",()=>{
 index=0;showQuestion();
});
function nextQuestion(){
 index++;
 showQuestion();
}
function checkAnswer(){
 const answer=document.getElementById("answer").value.trim();
 const feedback=document.getElementById("feedback");
 if(!answer){
  alert("Bạn hãy nhập hoặc nói câu trả lời trước nhé!");
  return;
 }
 practiced++;
 if(!completed.includes(currentTopic)) completed.push(currentTopic);
 localStorage.setItem("sm_count",practiced);
 localStorage.setItem("sm_topics",JSON.stringify(completed));
 updateProgress();

 const words=answer.split(/\s+/).filter(Boolean).length;
 feedback.style.display="block";
 feedback.innerHTML="<b>🌟 Good effort!</b><br>"+
 "Bạn đã hoàn thành một lượt luyện tập.<br>"+
 "Số từ trong câu trả lời: <b>"+words+"</b>.<br>"+
 "Gợi ý: Hãy kiểm tra ngữ pháp, dùng từ nối như <i>and, because, also</i> "+
 "và bổ sung một ví dụ để câu trả lời tự nhiên hơn.";
}
function listen(){
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SpeechRecognition){
  alert("Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bạn có thể nhập câu trả lời nhé.");
  return;
 }
 const recognition=new SpeechRecognition();
 recognition.lang="en-US";
 recognition.interimResults=false;
 recognition.onresult=(event)=>{
  document.getElementById("answer").value=event.results[0][0].transcript;
 };
 recognition.onerror=()=>alert("Không nhận được giọng nói. Hãy thử lại hoặc nhập câu trả lời.");
 recognition.start();
}
updateProgress();
showQuestion();
</script>
</body>
</html>
