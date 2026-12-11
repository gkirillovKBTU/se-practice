# Inventory order checker

The browser runs the calculator locally and starts with fictional example values.
No build or package installation is required. From the repository root, serve
only the implementation directory and open the displayed local URL.

```text
cd sis-06/code
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/, enter stock and quantity, and choose **Check order**.
The result is a projection. Running the check leaves both input values intact.
