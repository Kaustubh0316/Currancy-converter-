var fromSelect = document.getElementById("fromCurrency");
var toSelect = document.getElementById("toCurrency");
var amountInput = document.getElementById("amount");
var resultText = document.getElementById("result");
var historyList = document.getElementById("historyList");

var historyArray = [];

fetch("https://api.frankfurter.dev/v1/currencies")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    var htmlOptions = "";
    for (var code in data) {
      htmlOptions += "<option value='" + code + "'>" + code + " - " + data[code] + "</option>";
    }
    fromSelect.innerHTML = htmlOptions;
    toSelect.innerHTML = htmlOptions;

    fromSelect.value = "USD";
    toSelect.value = "INR";
  });

function swapCurrencies() {
  var temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
}

function convert() {
  var amount = amountInput.value;
  var from = fromSelect.value;
  var to = toSelect.value;

  if (amount == "" || amount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  if (from == to) {
    var sameOutput = amount + " " + from + " = " + amount + " " + to;
    resultText.innerHTML = sameOutput;
    addToHistory(sameOutput);
    return;
  }

  resultText.innerHTML = "Loading...";

  var url = "https://api.frankfurter.dev/v1/latest?base=" + from + "&symbols=" + to;

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      var rate = data.rates[to];
      var total = (amount * rate).toFixed(2);
      var output = amount + " " + from + " = " + total + " " + to;

      resultText.innerHTML = output;
      addToHistory(output);
    });
}
function addToHistory(text) {
  historyArray.unshift(text);

  if (historyArray.length > 5) {
    historyArray.pop();
  }

  var listHTML = "";
  for (var i = 0; i < historyArray.length; i++) {
    listHTML += "<li>" + historyArray[i] + "</li>";
  }
  historyList.innerHTML = listHTML;
}
