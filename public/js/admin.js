async function load(){
  const res = await fetch('/api/complaints');
  const data = await res.json();

  document.getElementById('data').innerText =
    JSON.stringify(data, null, 2);
}