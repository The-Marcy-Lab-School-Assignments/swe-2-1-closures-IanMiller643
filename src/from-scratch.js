const makeIdFunc = () => {
  let count = 0;
  const idFunc = () => {
    count++;
    return count;
  }
  return idFunc;
};

const makePasswordChecker = (correctPassword) => {
  let wrong = 0;
  return (guess) => {
    if (wrong > 2) {
      return 'Account locked';
    }
    if (guess === correctPassword) {
      return true;
    } else {
      wrong++;
      return false;
    }
  }
};

const makeMultiplier = (multiplier) => {
  return (nums) => {
    return nums.map((num) => num * multiplier);
  }
};

const makeFilterByLength = (length) => {
  return (strings) => {
    return strings.filter((str) => str.length <= length);
  }
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade >= 0 && grade <= 100) {
        grades.push(grade);
        return true;
      } else {
        return false;
      }
    },
    getAverage() {
      if (grades.length > 0) {
        return grades.reduce((acc, curr) => acc + curr, 0) / grades.length;
      } else {
        return 0;
      }
    },
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return [...items];
    },
    addItem(item) {
      if (typeof item === 'string') {
        items.push(item);
        console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      }
      return items.length;
    },
    removeItem(item) {
      if (items.includes(item)) {
        items.splice(items.indexOf(item), 1);
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
        return true;
      } else {
        console.log(`${item} not found.`);
      }
      return false;
    },
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
