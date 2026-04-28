document.getElementById('form').addEventListener('submit', async e => {
  e.preventDefault();

  const res = await fetch('/api/complaints', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      description: desc.value,
      manualCategory: category.value
    })
  });

  const data = await res.json();
  result.innerText = "Complaint ID: " + data.complaint.id;
});