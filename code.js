// เปลี่ยนสถานะผู้ใช้เป็น "banned" แล้วส่งออบเจกต์กลับไป
function banUser(userObj) {
    userObj.status = "banned";
    return userObj;
}

//Thawatchai-Kittisakritthi