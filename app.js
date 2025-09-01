const API_URL = "YOUR_GOOGLE_SCRIPT_URL"; // ضع هنا رابط Google Apps Script

function submitAttendance(status) {
  const name = document.getElementById("name").value;
  const number = document.getElementById("number").value;
  const birthday = document.getElementById("birthday").value;

  if (!name || !number || !birthday) {
    document.getElementById("statusMessage").innerText = "من فضلك ادخل كل البيانات.";
    return;
  }

  const record = { name, number, birthday, status };

  fetch(API_URL, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify(record)
  })
  .then(() => {
    document.getElementById("statusMessage").innerText = "تم تسجيل " + status + " بنجاح ✅";
    document.getElementById("attendanceForm").reset();
  })
  .catch(err => {
    console.error("Error:", err);
    document.getElementById("statusMessage").innerText = "حصل خطأ اثناء التسجيل ❌";
  });
}
