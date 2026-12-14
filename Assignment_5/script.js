console.log('Start');
setTimeout(() => console.log('Timer'), 0);
Promise.resolve().then(() => console.log('Promise'));
console.log('End');

function delayCallback(ms, callback) {
    setTimeout(() => callback('Callback done'), ms);
}

function delayPromise(ms) {
    return new Promise(resolve => setTimeout(() => resolve('Promise done'), ms));
}

function createCounter() {
    let count = 0;
    return () => ++count;
}

function makeTask(name, ms, fail = false) {
    return () => new Promise((resolve, reject) => {
        console.log(name + ' started');
        setTimeout(() => {
            console.log(name + ' finished');
            fail ? reject(new Error(name + ' failed')) : resolve(name);
        }, ms);
    });
}

async function runWithLimit(tasks, limit) {
    const results = [];
    let next = 0;

    async function worker() {
        while (next < tasks.length) {
            const index = next++;
            results[index] = await tasks[index]();
        }
    }

    const workers = [];
    for (let i = 0; i < limit; i++) {
        workers.push(worker());
    }

    await Promise.all(workers);
    return results;
}

async function run() {
    delayCallback(100, message => console.log(message));
    console.log(await delayPromise(200));

    const counter = createCounter();
    console.log('Counter:', counter(), counter(), counter());

    console.log(await Promise.all([delayPromise(300), delayPromise(300)]));
    console.log(await Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Failed'))]));

    try {
        await makeTask('Bad Task', 300, true)();
    } catch (error) {
        console.log('Caught:', error.message);
    }

    const tasks = [
        makeTask('Task 1', 3000),
        makeTask('Task 2', 1000),
        makeTask('Task 3', 2000),
        makeTask('Task 4', 1000)
    ];

    console.time('runWithLimit');
    const results = await runWithLimit(tasks, 2);
    console.timeEnd('runWithLimit');
    console.log('Results:', results);
}

run();
