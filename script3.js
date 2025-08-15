   function appendValue(val) {
      document.getElementById("result").value += val;
    }

    function clearResult() {
      document.getElementById("result").value = "";
    }

    function calculate() {
      try {
        let res = eval(document.getElementById("result").value);
        document.getElementById("result").value = res;
      } catch {
        document.getElementById("result").value = "Error";
      }
    }
      document.addEventListener("keydown", function(e) {
      if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key)) {
        appendValue(e.key);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        calculateResult();
      } else if (e.key === 'Backspace') {
        backspace();
      } else if (e.key === 'Escape') {
        clearDisplay();
      }
    });