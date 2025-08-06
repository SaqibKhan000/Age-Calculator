function calculateAge() {
  let myDateInput = document.querySelector("input");

  let dateObj1 = new Date(myDateInput.value);
  let d1 = dateObj1.getDate();
  let m1 = dateObj1.getMonth();
  let y1 = dateObj1.getFullYear();

  let dateObj2 = new Date();
  let d2 = dateObj2.getDate();
  let m2 = dateObj2.getMonth() + 1;
  let y2 = dateObj2.getFullYear();

  let months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  if(d1 > d2){
    d2 += months[m2 - 1];
    m2 -= 1;
  }

  if(m1 > m2){
    m2 += 12;
    y2 -= 1;
  }

  let d3 = d2 - d1;
  let m3 = m2 - m1;
  let y3 = y2 - y1;

  document.querySelector(".day").textContent = d3;
  document.querySelector(".month").textContent = m3;
  document.querySelector(".year").textContent = y3;
}
