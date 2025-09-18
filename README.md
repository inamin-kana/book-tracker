## Approach

It was the first time using Angular and writing Unit test, and honestly took more than three hours. However, I learned a lot and stayed motivated throughout the work.

- First, I checked the README in the main repository. To understand the basic structure of Angular, I also read some blogs on the internet while comparing them with the project code.
- After that, I reviewed key tools such as FormBuilder, validation, and Signals.
- When I got stuck, I asked ChatGPT for help, and if I still couldn’t understand the code, I searched the internet as well.

## Assumptions & Decisions

- Planning
   - Along the README in the main repository, I worked Form --> service --> List in order. 
   - Since it was taking the time, I decided not to do the Bonus activity (filter).

- Design
   - I am more comfortable with CSS, so I decided not to use Angular Material and did the styling myself.
   - Book list has only Title, Author and State, so I chose a grid layout with card.

## Doubts or Blockers
- hen using `group` with Validators, the values were mixed with `null` and I got a type error. That’s why I switched to `nonNullable.group`.
- I wondered if it would be better to put `[disabled]="addBookForm.invalid"` on the form button.
-  The status toggle has a transition, but with dynamic code it didn’t work as expected. I decided not to spend the time on it and left it.
- I got stuck when writing tests in general. I need to brush up on this part.
-  I missed commenting out the type definition with `id`. It seems to be related to Timestamp, but I used `uuid` instead and struggled a bit with it during the testing phase.
