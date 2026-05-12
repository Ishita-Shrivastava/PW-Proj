// ============================================
// IDENTIFIER RULES IN JAVASCRIPT
// ============================================

// RULE 1: Must start with a letter, underscore (_), or dollar sign ($)
var name = "Ishita";           // ✓ Valid - starts with letter
var _name = "Ishita";          // ✓ Valid - starts with underscore
var $name = "Ishita";          // ✓ Valid - starts with dollar sign
// var 1name = "Ishita";        // ✗ Invalid - starts with digit

// DETAILED EXAMPLES FOR BETTER UNDERSTANDING:
console.log("\n--- RULE 1: Starting Characters ---");
var firstName = "John";        // ✓ Common practice - letter
var _privateVariable = "secret"; // ✓ Used for private/internal variables
var $jquery = "jQuery";        // ✓ Dollar sign for special libraries
console.log("firstName:", firstName);
console.log("_privateVariable:", _privateVariable);
console.log("$jquery:", $jquery);

// RULE 2: Can contain letters, digits, underscores, and dollar signs
var firstName123 = "Ishita";   // ✓ Valid - contains letters and digits
var first_name = "Ishita";     // ✓ Valid - contains underscore
var first$name = "Ishita";     // ✓ Valid - contains dollar sign
// var first-name = "Ishita";   // ✗ Invalid - contains hyphen
// var first name = "Ishita";   // ✗ Invalid - contains space

// DETAILED EXAMPLES FOR BETTER UNDERSTANDING:
console.log("\n--- RULE 2: Valid Characters ---");
var userAge = 25;              // ✓ Digits allowed (not at start)
var user_profile_id = 123;     // ✓ Multiple underscores OK
var _count123_value = 456;     // ✓ Mix of everything
var calculateTotal = function() { // ✓ Valid function name
    return 100;
};
console.log("userAge:", userAge);
console.log("user_profile_id:", user_profile_id);
console.log("_count123_value:", _count123_value);
console.log("calculateTotal():", calculateTotal());

// RULE 3: Identifiers are case-sensitive
var name = "Lowercase";        // ✓ Valid
var Name = "Uppercase";        // ✓ Valid - different from 'name'
var NAME = "All Caps";         // ✓ Valid - different from 'name' and 'Name'

console.log(name);   // Output: "Uppercase" (most recent assignment)
console.log(Name);   // Output: "Uppercase"
console.log(NAME);   // Output: "All Caps"

// DETAILED EXAMPLES FOR BETTER UNDERSTANDING:
console.log("\n--- RULE 3: Case Sensitivity ---");
var myVar = "First Value";
var MyVar = "Second Value";    // Different from myVar
var MYVAR = "Third Value";     // Different from both

console.log("myVar =", myVar);
console.log("MyVar =", MyVar);
console.log("MYVAR =", MYVAR);

// Real-world example:
var student = "Alice";
var Student = "Bob";           // Different - class/constructor
console.log("student:", student);
console.log("Student:", Student);

// RULE 4: Cannot use JavaScript reserved words
// var var = "test";            // ✗ Invalid - 'var' is reserved keyword
// var function = "test";       // ✗ Invalid - 'function' is reserved keyword
// var return = "test";         // ✗ Invalid - 'return' is reserved keyword
// var if = "test";             // ✗ Invalid - 'if' is reserved keyword
// var class = "test";          // ✗ Invalid - 'class' is reserved keyword
// var for = "test";            // ✗ Invalid - 'for' is reserved keyword

// But you CAN use them in other ways:
var myVar = "valid";           // ✓ Valid - contains keyword
var myFunction = "valid";      // ✓ Valid - contains keyword
var myReturn = "valid";        // ✓ Valid - contains keyword

// DETAILED EXAMPLES FOR BETTER UNDERSTANDING:
console.log("\n--- RULE 4: Reserved Keywords ---");

// INCORRECT - These will throw errors:
// var return = 5;              // ✗ Error
// var new = "text";            // ✗ Error
// var switch = true;           // ✗ Error

// CORRECT - Use keywords as part of larger name:
var returnValue = 5;           // ✓ OK
var newUser = "John";          // ✓ OK
var switchStatus = true;       // ✓ OK

console.log("returnValue:", returnValue);
console.log("newUser:", newUser);
console.log("switchStatus:", switchStatus);

// Common RESERVED keywords to avoid:
var keywords = [
    "var", "let", "const",                    // Variable declarations
    "function", "return", "class",            // Functions and classes
    "if", "else", "switch", "case", "default", // Conditionals
    "for", "while", "do", "break", "continue", // Loops
    "try", "catch", "throw", "finally",       // Error handling
    "true", "false", "null", "undefined",     // Literals
    "new", "this", "super", "static",         // Object-related
];
console.log("Reserved Keywords:", keywords);

// RULE 5: Cannot start with a digit
var variable1 = "Ishita";      // ✓ Valid - digit is not first character
// var 1variable = "Ishita";    // ✗ Invalid - starts with digit
// var 123name = "Ishita";      // ✗ Invalid - starts with digit

// DETAILED EXAMPLES FOR BETTER UNDERSTANDING:
console.log("\n--- RULE 5: Cannot Start with Digit ---");
var item1 = "first";           // ✓ OK - starts with letter
var item2 = "second";          // ✓ OK - starts with letter
var v1_count = 10;             // ✓ OK - starts with letter
var item_2 = "third";          // ✓ OK - starts with letter

console.log("item1:", item1);
console.log("item2:", item2);
console.log("v1_count:", v1_count);
console.log("item_2:", item_2);

// WRONG - Would cause syntax errors:
// var 1item = "wrong";         // ✗ SyntaxError
// var 2name = "wrong";         // ✗ SyntaxError
// var 99bottles = "wrong";     // ✗ SyntaxError

// RULE 6: No spaces allowed in identifiers
var firstName = "Ishita";      // ✓ Valid
var FirstName = "Ishita";      // ✓ Valid
// var first name = "Ishita";   // ✗ Invalid - contains space
// var first Name = "Ishita";   // ✗ Invalid - contains space

// DETAILED EXAMPLES FOR BETTER UNDERSTANDING:
console.log("\n--- RULE 6: No Spaces Allowed ---");

// WRONG - Spaces create errors or multiple variables:
// var first name = "John";     // ✗ Creates error
// var person age = 25;         // ✗ Creates error
// var user name = "Alice";     // ✗ Creates error

// RIGHT - Use different techniques to separate words:
var firstName = "John";        // ✓ Camel case
var first_name = "John";       // ✓ Snake case
var FirstName = "John";        // ✓ Pascal case
var firstNameValue = "John";   // ✓ Descriptive camel case

console.log("Camel case - firstName:", firstName);
console.log("Snake case - first_name:", first_name);
console.log("Pascal case - FirstName:", FirstName);
console.log("Long camel case - firstNameValue:", firstNameValue);

// ============================================
// VALID IDENTIFIER EXAMPLES
// ============================================
var age = 25;
var personName = "Ishita";
var $price = 100;
var _privateVar = "private";
var userName123 = "user@123";
var MAXIMUM_SIZE = 1000;
var isActive = true;
var _constructor = "value";
var get$Value = 100;

// ============================================
// INVALID IDENTIFIER EXAMPLES (Commented out)
// ============================================
// var 123abc = "Invalid";              // ✗ Starts with digit
// var my-var = "Invalid";              // ✗ Contains hyphen
// var my var = "Invalid";              // ✗ Contains space
// var my.var = "Invalid";              // ✗ Contains dot
// var my@var = "Invalid";              // ✗ Contains @ symbol
// var my&var = "Invalid";              // ✗ Contains & symbol
// var var = "Invalid";                 // ✗ Reserved keyword
// var function = "Invalid";            // ✗ Reserved keyword
// var return = "Invalid";              // ✗ Reserved keyword
// var class = "Invalid";               // ✗ Reserved keyword
// var if = "Invalid";                  // ✗ Reserved keyword
// var else = "Invalid";                // ✗ Reserved keyword
// var for = "Invalid";                 // ✗ Reserved keyword
// var while = "Invalid";               // ✗ Reserved keyword
// var do = "Invalid";                  // ✗ Reserved keyword
// var switch = "Invalid";              // ✗ Reserved keyword
// var case = "Invalid";                // ✗ Reserved keyword
// var default = "Invalid";             // ✗ Reserved keyword
// var break = "Invalid";               // ✗ Reserved keyword
// var continue = "Invalid";            // ✗ Reserved keyword
// var true = "Invalid";                // ✗ Reserved keyword
// var false = "Invalid";               // ✗ Reserved keyword
// var null = "Invalid";                // ✗ Reserved keyword

// ============================================
// BEST PRACTICES FOR IDENTIFIERS
// ============================================
console.log("\n--- BEST PRACTICES ---");

// 1. Use meaningful names
var studentName = "Ishita";    // ✓ GOOD - Clear what it represents
// var a = "Ishita";            // ✗ BAD - Not meaningful

// 2. Use camelCase for variables and functions
var totalAmount = 500;         // ✓ GOOD
var calculateTotal = function() { return 100; }; // ✓ GOOD

// 3. Use PascalCase for classes/constructors
function Student(name) {       // ✓ GOOD
    this.name = name;
}
// function student(name) {}    // ✗ BAD - Not a convention for constructors

// 4. Use UPPERCASE for constants
var MAX_ATTEMPTS = 5;          // ✓ GOOD
var PI = 3.14159;              // ✓ GOOD

// 5. Use underscore (_) prefix for private variables
var _internalValue = 100;      // ✓ Indicates private
var publicValue = 200;         // ✓ Indicates public

// 6. Avoid single-letter variables (except for loops)
for (var i = 0; i < 3; i++) {  // ✓ OK - standard loop convention
    console.log("Loop index:", i);
}
// var x = 10;                  // ✗ BAD - not meaningful outside loops

// 7. Be consistent with naming
var userData = {};             // ✓ Consistent style
var userAge = 25;              // ✓ Consistent with userData
// var userDataInfo = {};       // ✗ Inconsistent - too many words

// Final Summary
console.log("\n--- IDENTIFIER RULES SUMMARY ---");
console.log("1. Start with: letter, underscore (_), or dollar sign ($)");
console.log("2. After first char: letters, digits, underscores, dollar signs");
console.log("3. Case-sensitive: myVar ≠ MyVar ≠ MYVAR");
console.log("4. No reserved keywords as identifiers");
console.log("5. No starting with digits");
console.log("6. No spaces allowed");
console.log("7. Use meaningful, readable names");
console.log("8. Follow naming conventions (camelCase, PascalCase, UPPERCASE)");

