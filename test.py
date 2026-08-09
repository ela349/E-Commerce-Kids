import os

# ======== CHANGE THIS PATH ========
folder_path = r"C:\Skincare E-App\frontend\src\assets\iloveimg-converted (1)"
# ==================================

# Supported image extensions
image_extensions = (".jpg", ".jpeg", ".png", ".bmp", ".gif", ".webp", ".tiff")

# Get all image files
image_files = [
    f for f in os.listdir(folder_path)
    if f.lower().endswith(image_extensions)
]

# Sort files alphabetically
image_files.sort()

# Step 1: Rename to temporary names (avoids filename conflicts)
temp_names = []
for i, filename in enumerate(image_files):
    old_path = os.path.join(folder_path, filename)
    temp_name = f"temp_{i}{os.path.splitext(filename)[1]}"
    temp_path = os.path.join(folder_path, temp_name)

    os.rename(old_path, temp_path)
    temp_names.append(temp_name)

# Step 2: Rename temporary files to sequential numbers
for i, temp_name in enumerate(temp_names, start=1):
    ext = os.path.splitext(temp_name)[1]
    old_path = os.path.join(folder_path, temp_name)
    new_name = f"{i}{ext}"
    new_path = os.path.join(folder_path, new_name)

    os.rename(old_path, new_path)

print(f"Done! Renamed {len(temp_names)} images.")