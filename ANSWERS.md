# React Quiz Arena: Answers

Name: Merry Pearl Villegas
GitHub username: Pearl-0617

# React Quiz Arena — Answers

## Part B · Predictions

P1: B, because React Strict Mode runs the effect setup an extra time in development, so the fetch can appear twice.  
Actually: Two requests for questions.json appeared in the Network tab during development.

P2: B, because the fetch receives a failed response for the missing question.json file, and the catch block changes the status to error.  
Actually: The page displayed "Could not load the questions."

P3: C, because the reducer throws an error when it receives the unknown action type 'strat'.  
Actually: The app showed an error in the Console when Start was clicked.

P4: A, because "A string of HTML" is incorrect. The selected option turns red, the correct option turns green, the other options fade, and the score stays at 0 / 120.  
Actually: The score stayed at 0 / 120 and the options showed the incorrect/correct colours.

P5: B, because nextRef.current is null in the click handler before React has rendered the Next button.  
Actually: The Next button appeared, but the Console showed an error because focus was called on null.

P6: B, because the finished screen removes the Timer component, so React runs the effect cleanup and clears the interval.  
Actually: The timer stopped when the game ended and the Timer component was removed.

P7: B, because removing the cleanup leaves both intervals running in development Strict Mode.  
Actually: About two seconds disappeared for every real second.

P8: B, because each call to useLocalStorage creates its own independent useState value; the two components do not share state automatically.  
Actually: The other component did not immediately show the score added by the first component.

P9: B, because before useMemo, the leaderboard sorted again on each of the three renders caused by typing Ana one character at a time.  
Actually: The Console logged sorting three times while typing Ana.

P10: B, because Header is outside SettingsContext, so useContext receives null and reading difficulty from null causes an error.  
Actually: The app showed an error because difficulty was read from null.

## Part C · Bug hunt

Bug 1:  
What I saw: The page became blank or kept re-rendering immediately.  
Why it happened: The button used onClick={giveBonus()}, which called giveBonus during rendering instead of waiting for a click. That updated state during render.  
How I fixed it: I changed it to onClick={giveBonus} so React calls the function only after the button is clicked.

Bug 2:  
What I saw: The name input lost focus after typing a character.  
Why it happened: NameField was declared inside PlayerCard, so a new component function was created on every PlayerCard render. React treated it as a different component and remounted the input.  
How I fixed it: I moved NameField outside PlayerCard and passed name and setName as props.

Bug 3:  
What I saw: Bonus +5 XP added only 1 XP instead of 5.  
Why it happened: Every loop iteration used the same old xp value from the render, so the updates did not build on one another.  
How I fixed it: I used the functional update setXp((prevXp) => prevXp + 5).

Bug 4:  
What I saw: A newly earned badge did not appear immediately.  
Why it happened: badges.push() mutated the existing array, and setBadges received the same array reference. React may skip rendering when the state reference has not changed.  
How I fixed it: I created a new array with setBadges((prevBadges) => [...prevBadges, newBadge]).

Bug 5:  
What I saw: A 0 appeared under the buttons before earning a badge.  
Why it happened: badges.length && (...) evaluates to 0 when the array is empty, and React renders that number.  
How I fixed it: I changed the condition to badges.length > 0 && (...).

## Part D · Challenges

D1 — Answer with number keys: Completed.  
I added keyboard controls so pressing 1, 2, 3, or 4 selects the corresponding answer. Pressing Enter moves to the next question after an answer has been selected. The keyboard controls only work during an active game, and hidden options cannot be selected.

D2 — Shuffle questions: Completed.  
I added a shuffleQuestions function that uses the Fisher-Yates shuffle algorithm to randomize the order of questions whenever a new game starts. The answer options within each question keep their original order.

D3 — 50/50 lifeline: Completed.  
I added a 50/50 lifeline that removes two incorrect answer options from the current question. It can only be used once per game and cannot be used after an answer has been selected. All four options return when moving to the next question, but the lifeline remains used until a new game starts.
