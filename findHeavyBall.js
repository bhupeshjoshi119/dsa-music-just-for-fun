/**
 * balls[i] contains the weight of ball i
 * One ball is heavier than all others.
 */

function findHeavyBall(balls) {
    if (balls.length !== 9) {
        throw new Error("Exactly 9 balls are required.");
    }

    // Sum helper
    const sum = (arr) => arr.reduce((a, b) => a + b, 0);

    const groupA = balls.slice(0, 3);
    const groupB = balls.slice(3, 6);
    const groupC = balls.slice(6, 9);

    let candidateGroup;
    let offset;

    const weightA = sum(groupA);
    const weightB = sum(groupB);

    // First weighing
    if (weightA > weightB) {
        candidateGroup = groupA;
        offset = 0;
    } else if (weightB > weightA) {
        candidateGroup = groupB;
        offset = 3;
    } else {
        candidateGroup = groupC;
        offset = 6;
    }

    // Second weighing
    if (candidateGroup[0] > candidateGroup[1]) {
        return offset;
    } else if (candidateGroup[1] > candidateGroup[0]) {
        return offset + 1;
    } else {
        return offset + 2;
    }
}

// Example:
// Ball at index 7 is heavier
const balls = [10, 10, 10, 10, 10, 10, 10, 11, 10];

const heavyBallIndex = findHeavyBall(balls);

console.log(`Heavy ball found at index: ${heavyBallIndex}`);

function findHeavyBallBruteForce(balls) {
    let heavyIndex = 0;

    for (let i = 1; i < balls.length; i++) {
        if (balls[i] > balls[heavyIndex]) {
            heavyIndex = i;
        }
    }

    return heavyIndex;
}

const balls = [10, 10, 10, 10, 10, 10, 10, 11, 10];

console.log(findHeavyBallBruteForce(balls));
