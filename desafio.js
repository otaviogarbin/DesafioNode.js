// husky.js - versão minimalista
async function main() {
  try {
    const res = await fetch('https://dog.ceo/api/breed/husky/images/random');
    const data = await res.json();
    
    console.log('🐺 Husky:', data.message);
  } catch (err) {
    console.error('Erro:', err.message);
  }
}

main();