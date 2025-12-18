// =======================================
// FORÇAR INÍCIO DO SITE NO TOPO (SEÇÃO 1)
// =======================================
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

// =======================================
// SCROLL REVEAL — ANIMAÇÃO DAS SEÇÕES
// =======================================
const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length > 0) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach(el => observer.observe(el));
}

// =======================================
// MINI GAME — DESAFIO DA SENHA
// =======================================

// Elementos
const passwordInput = document.getElementById("password");
const rulesList = document.getElementById("rulesList");
const checkBtn = document.getElementById("checkBtn");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const result = document.getElementById("result");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const resetBtn = document.getElementById("resetBtn");

// Verifica se o game existe na página
const gameExists =
  passwordInput &&
  rulesList &&
  checkBtn &&
  strengthFill &&
  strengthText &&
  result &&
  resetBtn;

if (!gameExists) {
  console.warn("Mini game não encontrado — JS do game não inicializado.");
} else {

  // =======================================
  // REGRAS DE SEGURANÇA DA SENHA
  // =======================================
  const rules = [
    {
      text: "8 a 18 caracteres",
      test: p => p.length >= 8 && p.length <= 18
    },
    {
      text: "Pelo menos 2 letras maiúsculas",
      test: p => (p.match(/[A-Z]/g) || []).length >= 2
    },
    {
      text: "Pelo menos 2 letras minúsculas",
      test: p => (p.match(/[a-z]/g) || []).length >= 2
    },
    {
      text: "Pelo menos 3 números",
      test: p => (p.match(/[0-9]/g) || []).length >= 3
    },
    {
      text: "Exatamente 2 símbolos (!@#$%&*)",
      test: p => (p.match(/[!@#$%&*]/g) || []).length === 2
    },
    {
      text: "Números e símbolos não podem estar juntos",
      test: p => !/([0-9][!@#$%&*]|[!@#$%&*][0-9])/.test(p)
    }
  ];

  // =======================================
  // RENDERIZAR LISTA DE REGRAS
  // =======================================
  function renderRules() {
    rulesList.innerHTML = "";

    rules.forEach((rule, index) => {
      const li = document.createElement("li");
      li.textContent = rule.text;
      li.id = `rule-${index}`;
      rulesList.appendChild(li);
    });
  }

  // =======================================
  // ATUALIZAR FORÇA DA SENHA
  // =======================================
  function updateStrength(password) {
    let validCount = 0;

    rules.forEach((rule, index) => {
      const li = document.getElementById(`rule-${index}`);

      if (rule.test(password)) {
        li.classList.add("valid");
        validCount++;
      } else {
        li.classList.remove("valid");
      }
    });

    const strength = Math.round((validCount / rules.length) * 100);

    strengthFill.style.width = `${strength}%`;
    strengthText.textContent = `Força da senha: ${strength}%`;

    checkBtn.disabled = validCount !== rules.length;
  }

  // =======================================
  // EVENTOS
  // =======================================
  passwordInput.addEventListener("input", e => {
    updateStrength(e.target.value);
  });

  checkBtn.addEventListener("click", () => {
    result.classList.add("show");
    resultTitle.textContent = "Senha aprovada";
    resultText.textContent =
      "Sua senha atende a todos os critérios de segurança definidos.";
  });

  resetBtn.addEventListener("click", () => {
    passwordInput.value = "";
    strengthFill.style.width = "0%";
    strengthText.textContent = "Força da senha";
    result.classList.remove("show");
    updateStrength("");
    passwordInput.focus();
  });

  // =======================================
  // INICIALIZAÇÃO DO GAME
  // =======================================
  renderRules();
  updateStrength("");

  const togglePassword = document.getElementById("togglePassword");

    togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "🙈" : "👁";
    });

}

