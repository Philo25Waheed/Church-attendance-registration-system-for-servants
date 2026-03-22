// ===========================================
// ملف: Code.gs
// الوظيفة: التعامل مع Google Sheets والبيانات
// ===========================================

function doGet() {
  return HtmlService.createTemplateFromFile('index')
      .evaluate()
      .setTitle('سجل الحضور - الأنشطة الكنسية')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * دالة مساعدة للحصول على الجدول بشكل آمن
 */
function getSheet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      throw new Error('لا يمكن الوصول إلى جدول البيانات. تأكد من فتح الملف في Google Sheets');
    }
    
    const sheet = ss.getActiveSheet();
    if (!sheet) {
      throw new Error('لا يمكن الوصول إلى الصفحة النشطة');
    }
    
    return sheet;
  } catch (error) {
    console.error('خطأ في الوصول للجدول:', error.toString());
    throw error;
  }
}

/**
 * إضافة تسجيل حضور جديد
 */
function addAttendance(name, fridayDate, mass, visitation, lesson, service) {
  try {
    const sheet = getSheet();
    const registrationDate = new Date();
    
    // التحقق من صحة التاريخ
    if (!fridayDate || fridayDate === '') {
      throw new Error('التاريخ مطلوب');
    }
    
    const fridayDateObj = new Date(fridayDate);
    if (isNaN(fridayDateObj.getTime())) {
      throw new Error('صيغة التاريخ غير صحيحة. استخدم الصيغة: YYYY-MM-DD (مثال: 2026-01-01)');
    }
    
    // إضافة الصف
    sheet.appendRow([
      name,
      fridayDateObj,
      registrationDate,
      mass ? 'نعم' : 'لا',
      visitation ? 'نعم' : 'لا',
      lesson ? 'نعم' : 'لا',
      service ? 'نعم' : 'لا'
    ]);
    
    return { 
      success: true, 
      message: '✅ تم تسجيل الحضور بنجاح'
    };
    
  } catch (error) {
    console.error('خطأ في الإضافة:', error.toString());
    return { 
      success: false, 
      message: '❌ ' + error.toString()
    };
  }
}

/**
 * دالة للتحقق من الاتصال بالجدول
 */
function testConnection() {
  try {
    const sheet = getSheet();
    return { 
      success: true, 
      message: '✅ الاتصال بالجدول ناجح',
      sheetName: sheet.getName(),
      rowCount: sheet.getLastRow()
    };
  } catch (error) {
    return { 
      success: false, 
      message: '❌ ' + error.toString()
    };
  }
}
