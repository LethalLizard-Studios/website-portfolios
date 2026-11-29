// What the code window shows when each skill bubble is clicked.
// The keys must match the names in `coding` in sarah.js.
export const snippets = {
  HTML: {
    file: 'sarah.html',
    code: `<section id="sarah">
  <h1>Sarah</h1>
  <p>Art, games, design</p>
</section>`,
  },
  CSS: {
    file: 'sarah.css',
    code: `.sarah {
  background: #fbf6f0;
  color: #46283f;
  accent-color: #c9808d;
}`,
  },
  JavaScript: {
    file: 'sarah.js',
    code: `const sarah = {
  makes: ['art', 'games', 'design'],
}`,
  },
  SQL: {
    file: 'sarah.sql',
    code: `SELECT title
FROM projects
WHERE creator = 'Sarah';`,
  },
  Java: {
    file: 'Sarah.java',
    code: `public class Sarah {
  public static void main(String[] args) {
    System.out.println("Hi, I'm Sarah!");
  }
}`,
  },
  Python: {
    file: 'sarah.py',
    code: `makes = ["art", "games", "design"]

for thing in makes:
    print(f"Sarah makes {thing}")`,
  },
  C: {
    file: 'sarah.c',
    code: `#include <stdio.h>

int main(void) {
    printf("Hi, I'm Sarah!");
    return 0;
}`,
  },
  'C#': {
    file: 'Sarah.cs',
    code: `using UnityEngine;

public class Sarah : MonoBehaviour {
    void Start() {
        Debug.Log("Hi, I'm Sarah!");
    }
}`,
  },
  'React Native': {
    file: 'Sarah.jsx',
    code: `import { Text } from 'react-native'

export default function Sarah() {
  return <Text>Hi, I'm Sarah!</Text>
}`,
  },
  Firebase: {
    file: 'firebase.js',
    code: `import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const app = initializeApp(config)
const auth = getAuth(app)`,
  },
  Git: {
    file: 'terminal',
    code: `git add portfolio
git commit -m "Add Sarah's work"
git push`,
  },
}
