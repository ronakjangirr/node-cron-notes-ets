1️⃣ What is the util module in Node.js?
util is a built-in Node.js module that provides utility functions for common tasks.

It’s mostly used for:
Converting callback-based functions to Promise-based (promisify).
Inspecting objects (util.inspect).
Formatting strings (util.format).
Custom inheritance (util.inherits) — less common in modern code.

Think of it as a helper toolbox for Node.js developers.


⚖️ Comparison
Version	                Style	        Code Cleanliness	                        Error Handling
Callback	            Old-style	    Nested callbacks (callback hell if many)	Must handle manually
Promisify+async/await	Modern	        Clean and linear                        	Try/catch works easily



3️⃣ Summary
Function	            Real-life Use Case
promisify(fn)	        Convert callback-based APIs to async/await
inspect(obj, opts)	    Pretty-print objects for debugging
format(fmt, ...)	    Format strings dynamically (like printf)
types.isPromise(obj)	Type checking for Promises, RegExps, Buffers, etc.
inherits(child, parent)	Classical inheritance (less common now, mostly for old code)

💡 Analogy:
Think of util as a Swiss Army knife for Node.js:
Promisify = converts old tools to modern use
Inspect = magnifying glass for debugging
Format = precision cutter for strings
Types = quality checker for variables



✅ Difference between console vs util.inspect()

Feature	                console.log()   	util.inspect()
Depth control	        ❌ No	           ✅ Yes (depth: null)
Color output	        ❌ No	           ✅ Yes (colors: true)
Better for debugging	⚙️ Limited	        💪 Excellent