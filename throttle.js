function throttle(fn, delay) {
  let isCalled = false;

  return function (...args) {
    console.log(args);
    if (!isCalled) {
      isCalled = true;
      fn.apply(this, args);

      setTimeout(() => {
        isCalled = false;
      }, delay);
    }
  };
}
