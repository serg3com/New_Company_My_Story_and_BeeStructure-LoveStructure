function toggleMore(){
  const more = document.getElementById("more");
  const btn = document.getElementById("btn");

  if(more.classList.contains("hidden")){
    more.classList.remove("hidden");
    btn.textContent = "Hide";
  } else {
    more.classList.add("hidden");
    btn.textContent = "Read more";
  }
}