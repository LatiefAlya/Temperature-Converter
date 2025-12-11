
      let fromUnit = "celsius";

      const tempInput = document.getElementById("tempInput");
      const celsiusResult = document.getElementById("celsiusResult");
      const fahrenheitResult = document.getElementById("fahrenheitResult");
      const kelvinResult = document.getElementById("kelvinResult");
      const formulaText = document.getElementById("formulaText");

      function selectFromUnit(unit) {
        fromUnit = unit;

        // Update button
        document.querySelectorAll(".unit-btn").forEach((btn) => {
          btn.classList.remove("active");
        });
        document.querySelector(`[data-unit="${unit}"]`).classList.add("active");

        convertTemperature();
      }

      function convertTemperature() {
        const inputValue = parseFloat(tempInput.value) || 0;
        let celsius, fahrenheit, kelvin;

        // Convert input to all units
        if (fromUnit === "celsius") {
          celsius = inputValue;
          fahrenheit = (celsius * 9) / 5 + 32;
          kelvin = celsius + 273.15;

          formulaText.innerHTML = `
                    °F = (${celsius} × 9/5) + 32 = ${fahrenheit.toFixed(
            2
          )}°F<br>
                    K = ${celsius} + 273.15 = ${kelvin.toFixed(2)}K
                `;
        } else if (fromUnit === "fahrenheit") {
          fahrenheit = inputValue;
          celsius = ((fahrenheit - 32) * 5) / 9;
          kelvin = celsius + 273.15;

          formulaText.innerHTML = `
                    °C = (${fahrenheit} - 32) × 5/9 = ${celsius.toFixed(
            2
          )}°C<br>
                    K = ${celsius.toFixed(2)} + 273.15 = ${kelvin.toFixed(2)}K
                `;
        } else if (fromUnit === "kelvin") {
          kelvin = inputValue;
          celsius = kelvin - 273.15;
          fahrenheit = (celsius * 9) / 5 + 32;

          formulaText.innerHTML = `
                    °C = ${kelvin} - 273.15 = ${celsius.toFixed(2)}°C<br>
                    °F = (${celsius.toFixed(
                      2
                    )} × 9/5) + 32 = ${fahrenheit.toFixed(2)}°F
                `;
        }
        celsiusResult.textContent = celsius.toFixed(2);
        fahrenheitResult.textContent = fahrenheit.toFixed(2);
        kelvinResult.textContent = kelvin.toFixed(2);
      }
      tempInput.addEventListener("input", convertTemperature);

      convertTemperature();
 