function processConfirm(answer) {
    let result;

    if (answer) {
        result = "Excellent. We'll play a nice game of chess.";
    } else {
        result = "Maybe later then.";
    }

    return result;
}

let answer = confirm("Shall we play a game of chess?");
let message = processConfirm(answer);

alert(message);
document.write(message);
