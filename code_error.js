function checkAccountStatus(isBanned, isVerified) {
    if (!isBanned || isVerified) {
        //ผิดบรรทัดที่2ต้องเป็น if (!isBanned && isVerified) {
        return "เข้าสู่ระบบได้";
    }
        return "ไม่สามารถเข้าสู่ระบบได้";
    }
//Thawatchai-Kittisakritthi