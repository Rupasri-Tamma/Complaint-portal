async function track(){
  const res = await fetch('/api/complaints/' + id.value);
  const data = await res.json();
  output.innerText = JSON.stringify(data, null, 2);
}