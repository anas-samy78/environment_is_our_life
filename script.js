document.getElementById("volunteerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = parseInt(document.getElementById("age").value);
  const area = document.getElementById("area").value;

  let center = "";

  if (age < 18) {
    center = "مركز تطوع للشباب في " + area;
  } else if (age >= 18 && age <= 40) {
    center = "مركز تطوع للكبار في " + area;
  } else {
    center = "مركز تطوع مناسب للعمر في " + area;
  }

  // رسالة داخل الصفحة
  document.getElementById("result").innerHTML = 
    `<p>شكرًا ${name}! أقرب مركز تطوع لك هو: ${center}</p>`;

  // رسالة منفصلة (نافذة منبثقة)
  alert(`شكرًا ${name}! أقرب مركز تطوع لك هو: ${center}`);
});
