// Import Firestore functions
import { db, collection, addDoc, getDocs, deleteDoc, doc, onSnapshot } from "./firebase-init.js";

// Add a name to Firestore
async function addName() {
    let input = document.getElementById("nameInput");
    let name = input.value.trim();

    if (name === "") {
        alert("Enter a name");
        return;
    }

    try {
        await addDoc(collection(db, "names"), {
            name: name,
            createdAt: new Date().toISOString(),
            timestamp: Date.now()
        });

        input.value = "";
        alert("Name added to Firestore!");
        
        // Refresh the list if we're on a page that shows names
        if (typeof showNames === 'function') {
            showNames();
        }
        if (typeof showDeleteNames === 'function') {
            showDeleteNames();
        }
    } catch (error) {
        console.error("Error adding name:", error);
        alert("Error adding name: " + error.message);
    }
}

// Display names from Firestore
async function showNames() {
    let list = document.getElementById("nameList");
    if (!list) return;

    try {
        const snapshot = await getDocs(collection(db, "names"));
        list.innerHTML = "";
        
        if (snapshot.empty) {
            let li = document.createElement("li");
            li.textContent = "No names found";
            list.appendChild(li);
            return;
        }

        snapshot.forEach((docSnapshot) => {
            let li = document.createElement("li");
            li.textContent = docSnapshot.data().name;
            list.appendChild(li);
        });
    } catch (error) {
        console.error("Error loading names:", error);
        list.innerHTML = "<li>Error loading names</li>";
    }
}

// Display names with delete buttons
async function showDeleteNames() {
    let list = document.getElementById("deleteList");
    if (!list) return;

    try {
        const snapshot = await getDocs(collection(db, "names"));
        list.innerHTML = "";
        
        if (snapshot.empty) {
            let li = document.createElement("li");
            li.textContent = "No names found";
            list.appendChild(li);
            return;
        }

        snapshot.forEach((docSnapshot) => {
            let li = document.createElement("li");
            li.textContent = docSnapshot.data().name + " ";

            let btn = document.createElement("button");
            btn.textContent = "Delete";
            btn.onclick = async () => {
                try {
                    await deleteDoc(doc(db, "names", docSnapshot.id));
                    alert("Name deleted from Firestore!");
                    showDeleteNames(); // Refresh the list
                } catch (error) {
                    console.error("Error deleting name:", error);
                    alert("Error deleting name: " + error.message);
                }
            };

            li.appendChild(btn);
            list.appendChild(li);
        });
    } catch (error) {
        console.error("Error loading names:", error);
        list.innerHTML = "<li>Error loading names</li>";
    }
}

// Make functions available globally
window.addName = addName;
window.showNames = showNames;
window.showDeleteNames = showDeleteNames;
