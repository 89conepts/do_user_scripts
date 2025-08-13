document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('pantry-form');
    const ingredientsInput = document.getElementById('ingredients');
    const recipeResultDiv = document.getElementById('recipe-result');
    const recipeNameEl = document.getElementById('recipe-name');
    const recipeDescriptionEl = document.getElementById('recipe-description');
    const recipeInstructionsEl = document.getElementById('recipe-instructions');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const ingredientsText = ingredientsInput.value;
        // Split by newline, trim whitespace from each line, and filter out empty lines.
        const ingredients = ingredientsText.split('\n')
                                           .map(ingredient => ingredient.trim())
                                           .filter(ingredient => ingredient !== '');

        if (ingredients.length === 0) {
            alert('Please enter at least one ingredient.');
            return;
        }

        // The backend API endpoint. Using 127.0.0.1 is often more reliable than localhost.
        const apiUrl = 'http://127.0.0.1:5000/api/recipes';

        // Display a loading message
        recipeNameEl.textContent = 'Finding a recipe...';
        recipeDescriptionEl.textContent = '';
        recipeInstructionsEl.innerHTML = '';
        recipeResultDiv.style.display = 'block';

        fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ingredients: ingredients }),
        })
        .then(response => {
            if (!response.ok) {
                // Handle HTTP errors like 400 or 500
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.error) {
                recipeNameEl.textContent = 'Error';
                recipeDescriptionEl.textContent = data.error;
                recipeInstructionsEl.innerHTML = '';
            } else {
                recipeNameEl.textContent = data.name;
                recipeDescriptionEl.textContent = data.description;

                // Clear previous instructions
                recipeInstructionsEl.innerHTML = '';
                data.instructions.forEach(step => {
                    const li = document.createElement('li');
                    li.textContent = step;
                    recipeInstructionsEl.appendChild(li);
                });
            }
        })
        .catch(error => {
            console.error('Error fetching recipe:', error);
            recipeNameEl.textContent = 'Failed to Fetch Recipe';
            recipeDescriptionEl.textContent = 'Could not connect to the server. Please ensure the backend server is running and accessible.';
            recipeInstructionsEl.innerHTML = '';
        });
    });
});
