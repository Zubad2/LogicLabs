const Q=[
["Safe","A safe has keys A and B, a time lock C (1 = locked period) and a manager override D. It opens (X = 1) if both keys are used outside the locked period, or if the override is on and exactly one key is used.","(A AND B AND NOT C) OR (D AND (A XOR B))"],
["Greenhouse","An alarm sounds if it is daytime (A = 1) and the temperature is too low (B = 0), or if the humidity is high (C = 1) and the vent is closed (D = 0).","(A AND NOT B) OR (C AND NOT D)"],
["Chemical tank","A warning is given if temperature A is high and pressure B is not high, or if pressure B is high and stirrer C is off, or if all three are 0.","(A AND NOT B) OR (B AND NOT C) OR (NOT A AND NOT B AND NOT C)"],
["Nested NOR","Complete the truth table for X = (((NOT A AND B) OR C) AND B) NOR (B XOR C).","(((NOT A AND B) OR C) AND B) NOR (B XOR C)",1],
["Mixed gates","Complete the truth table for X = (A NAND NOT C) XOR (NOT B NOR (A AND C)).","(A NAND NOT C) XOR (NOT B NOR (A AND C))",1],
["Majority vote","Three judges A, B and C vote. X is 1 when at least two vote 1. Complete the truth table.","(A AND B) OR (B AND C) OR (A AND C)",1],
["Lift","A lift motor runs (X = 1) only if the door is closed (A = 1), the lift is not overloaded (B = 0), and either call button C or D is pressed.","A AND NOT B AND (C OR D)"],
["Odd one out","X is 1 when an odd number of the inputs A, B and C are 1. Write an expression.","(A XOR B) XOR C"],
["Irrigation","A pump runs if the soil is dry (A = 0) and either it is night (B = 1) or the manual switch C is on, but never when the tank is empty (D = 1).","NOT A AND (B OR C) AND NOT D"],
["Double negative","Complete the truth table for X = NOT ((A NOR B) OR (NOT C NAND A)).","NOT ((A NOR B) OR (NOT C NAND A))",1]];
