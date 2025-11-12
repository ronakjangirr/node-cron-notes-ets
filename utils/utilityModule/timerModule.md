What is the Timers module in Node.js?
The Timers module in Node.js provides functions that let you schedule code execution after a delay or at regular intervals.
These are global functions, so you can use them directly — no need to import timers.
Under the hood, they are part of Node’s Event Loop system.


⚙️ Main Timer Functions
Function	                        Description
setTimeout(fn, delay)	            Run a function once after a delay (in milliseconds).
setInterval(fn, delay)	            Run a function repeatedly every given delay.
setImmediate(fn)	                Run a function immediately after the current event loop phase.
process.nextTick(fn)	            Run a function before the next event loop tick (higher priority).
clearTimeout()/clearInterval()	    Cancel a timer.


🧠 Summary
Timer	            Runs When	            Typical Use
setTimeout()	    After a delay	        Delayed tasks, retries
setInterval()	    Every interval	        Polling, scheduled jobs
setImmediate()	    After current I/O	    Cleanup, post-task work
process.nextTick()	Before next loop tick	High-priority microtasks


💡 Analogy:
Think of Node’s event loop as a train schedule:
setTimeout = next train in 5 minutes
setInterval = train every 5 minutes
setImmediate = next train right after current one
process.nextTick = sneak one tiny train before the next one arrives