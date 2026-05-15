import cv2

url = "http://10.164.47.106:8080/video"  # note the /video at the end
cap = cv2.VideoCapture(url)

if not cap.isOpened():
    print("❌ Could not open stream")
else:
    print("✅ Stream opened successfully")

while True:
    success, frame = cap.read()
    if not success:
        print("⚠️ Failed to read frame")
        break

    cv2.imshow("Stream Test", frame)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
