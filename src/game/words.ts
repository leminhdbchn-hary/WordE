// Sinh tự động từ bảng từ vựng trên Google Sheets. Đừng sửa tay: sửa trong bảng rồi xuất lại.
import type { Word } from './types'

export const WORDS: Word[] = [
{
"word": "mother",
"pos": "n",
"vi": "mẹ",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "father",
"pos": "n",
"vi": "bố",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "brother",
"pos": "n",
"vi": "anh trai, em trai",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "sister",
"pos": "n",
"vi": "chị gái, em gái",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "grandmother",
"pos": "n",
"vi": "bà",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "grandfather",
"pos": "n",
"vi": "ông",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "son",
"pos": "n",
"vi": "con trai",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "daughter",
"pos": "n",
"vi": "con gái",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "baby",
"pos": "n",
"vi": "em bé",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "family",
"pos": "n",
"vi": "gia đình",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "friend",
"pos": "n",
"vi": "bạn bè",
"level": "A1",
"topic": "Gia đình",
"example": ""
},
{
"word": "uncle",
"pos": "n",
"vi": "chú, bác, cậu",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "aunt",
"pos": "n",
"vi": "cô, dì, bác gái",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "cousin",
"pos": "n",
"vi": "anh chị em họ",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "husband",
"pos": "n",
"vi": "chồng",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "wife",
"pos": "n",
"vi": "vợ",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "neighbour",
"pos": "n",
"vi": "hàng xóm",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "parent",
"pos": "n",
"vi": "cha hoặc mẹ",
"level": "A2",
"topic": "Gia đình",
"example": ""
},
{
"word": "head",
"pos": "n",
"vi": "đầu",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "eye",
"pos": "n",
"vi": "mắt",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "ear",
"pos": "n",
"vi": "tai",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "nose",
"pos": "n",
"vi": "mũi",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "mouth",
"pos": "n",
"vi": "miệng",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "hand",
"pos": "n",
"vi": "bàn tay",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "foot",
"pos": "n",
"vi": "bàn chân",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "hair",
"pos": "n",
"vi": "tóc",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "arm",
"pos": "n",
"vi": "cánh tay",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "leg",
"pos": "n",
"vi": "chân",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "tooth",
"pos": "n",
"vi": "răng",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "face",
"pos": "n",
"vi": "khuôn mặt",
"level": "A1",
"topic": "Cơ thể",
"example": ""
},
{
"word": "shoulder",
"pos": "n",
"vi": "vai",
"level": "A2",
"topic": "Cơ thể",
"example": ""
},
{
"word": "finger",
"pos": "n",
"vi": "ngón tay",
"level": "A2",
"topic": "Cơ thể",
"example": ""
},
{
"word": "knee",
"pos": "n",
"vi": "đầu gối",
"level": "A2",
"topic": "Cơ thể",
"example": ""
},
{
"word": "neck",
"pos": "n",
"vi": "cổ",
"level": "A2",
"topic": "Cơ thể",
"example": ""
},
{
"word": "back",
"pos": "n",
"vi": "lưng",
"level": "A2",
"topic": "Cơ thể",
"example": ""
},
{
"word": "rice",
"pos": "n",
"vi": "cơm, gạo",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "bread",
"pos": "n",
"vi": "bánh mì",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "egg",
"pos": "n",
"vi": "trứng",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "milk",
"pos": "n",
"vi": "sữa",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "water",
"pos": "n",
"vi": "nước",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "apple",
"pos": "n",
"vi": "quả táo",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "banana",
"pos": "n",
"vi": "quả chuối",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "chicken",
"pos": "n",
"vi": "thịt gà",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "fish",
"pos": "n",
"vi": "cá",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "tea",
"pos": "n",
"vi": "trà",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "coffee",
"pos": "n",
"vi": "cà phê",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "juice",
"pos": "n",
"vi": "nước ép",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "cake",
"pos": "n",
"vi": "bánh ngọt",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "soup",
"pos": "n",
"vi": "súp, canh",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "breakfast",
"pos": "n",
"vi": "bữa sáng",
"level": "A1",
"topic": "Đồ ăn",
"example": "I have breakfast at seven."
},
{
"word": "lunch",
"pos": "n",
"vi": "bữa trưa",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "dinner",
"pos": "n",
"vi": "bữa tối",
"level": "A1",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "vegetable",
"pos": "n",
"vi": "rau củ",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "beef",
"pos": "n",
"vi": "thịt bò",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "pork",
"pos": "n",
"vi": "thịt lợn",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "salt",
"pos": "n",
"vi": "muối",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "sugar",
"pos": "n",
"vi": "đường",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "noodle",
"pos": "n",
"vi": "mì, bún, phở",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "meal",
"pos": "n",
"vi": "bữa ăn",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "dessert",
"pos": "n",
"vi": "món tráng miệng",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "recipe",
"pos": "n",
"vi": "công thức nấu ăn",
"level": "A2",
"topic": "Đồ ăn",
"example": ""
},
{
"word": "school",
"pos": "n",
"vi": "trường học",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "teacher",
"pos": "n",
"vi": "giáo viên",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "student",
"pos": "n",
"vi": "học sinh, sinh viên",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "book",
"pos": "n",
"vi": "quyển sách",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "pen",
"pos": "n",
"vi": "bút mực",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "pencil",
"pos": "n",
"vi": "bút chì",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "classroom",
"pos": "n",
"vi": "lớp học",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "lesson",
"pos": "n",
"vi": "bài học",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "homework",
"pos": "n",
"vi": "bài tập về nhà",
"level": "A1",
"topic": "Trường học",
"example": "I finish my homework after dinner."
},
{
"word": "desk",
"pos": "n",
"vi": "bàn học",
"level": "A1",
"topic": "Trường học",
"example": ""
},
{
"word": "library",
"pos": "n",
"vi": "thư viện",
"level": "A2",
"topic": "Trường học",
"example": "I borrow books from the library."
},
{
"word": "exam",
"pos": "n",
"vi": "kỳ thi",
"level": "A2",
"topic": "Trường học",
"example": ""
},
{
"word": "subject",
"pos": "n",
"vi": "môn học",
"level": "A2",
"topic": "Trường học",
"example": ""
},
{
"word": "dictionary",
"pos": "n",
"vi": "từ điển",
"level": "A2",
"topic": "Trường học",
"example": ""
},
{
"word": "uniform",
"pos": "n",
"vi": "đồng phục",
"level": "A2",
"topic": "Trường học",
"example": ""
},
{
"word": "timetable",
"pos": "n",
"vi": "thời khóa biểu",
"level": "A2",
"topic": "Trường học",
"example": ""
},
{
"word": "laboratory",
"pos": "n",
"vi": "phòng thí nghiệm",
"level": "A2",
"topic": "Trường học",
"example": ""
},
{
"word": "bookstore",
"pos": "n",
"vi": "hiệu sách",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "house",
"pos": "n",
"vi": "ngôi nhà",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "room",
"pos": "n",
"vi": "căn phòng",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "kitchen",
"pos": "n",
"vi": "nhà bếp",
"level": "A1",
"topic": "Nhà cửa",
"example": "Mum is cooking in the kitchen."
},
{
"word": "bedroom",
"pos": "n",
"vi": "phòng ngủ",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "bathroom",
"pos": "n",
"vi": "phòng tắm",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "door",
"pos": "n",
"vi": "cửa ra vào",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "window",
"pos": "n",
"vi": "cửa sổ",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "table",
"pos": "n",
"vi": "cái bàn",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "chair",
"pos": "n",
"vi": "cái ghế",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "bed",
"pos": "n",
"vi": "cái giường",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "garden",
"pos": "n",
"vi": "khu vườn",
"level": "A1",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "sofa",
"pos": "n",
"vi": "ghế sofa",
"level": "A2",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "mirror",
"pos": "n",
"vi": "cái gương",
"level": "A2",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "roof",
"pos": "n",
"vi": "mái nhà",
"level": "A2",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "stairs",
"pos": "n",
"vi": "cầu thang",
"level": "A2",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "floor",
"pos": "n",
"vi": "sàn nhà, tầng",
"level": "A2",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "wall",
"pos": "n",
"vi": "bức tường",
"level": "A2",
"topic": "Nhà cửa",
"example": ""
},
{
"word": "dog",
"pos": "n",
"vi": "con chó",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "cat",
"pos": "n",
"vi": "con mèo",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "bird",
"pos": "n",
"vi": "con chim",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "horse",
"pos": "n",
"vi": "con ngựa",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "cow",
"pos": "n",
"vi": "con bò",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "pig",
"pos": "n",
"vi": "con lợn",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "duck",
"pos": "n",
"vi": "con vịt",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "monkey",
"pos": "n",
"vi": "con khỉ",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "elephant",
"pos": "n",
"vi": "con voi",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "tiger",
"pos": "n",
"vi": "con hổ",
"level": "A1",
"topic": "Động vật",
"example": ""
},
{
"word": "rabbit",
"pos": "n",
"vi": "con thỏ",
"level": "A2",
"topic": "Động vật",
"example": ""
},
{
"word": "snake",
"pos": "n",
"vi": "con rắn",
"level": "A2",
"topic": "Động vật",
"example": ""
},
{
"word": "lion",
"pos": "n",
"vi": "con sư tử",
"level": "A2",
"topic": "Động vật",
"example": ""
},
{
"word": "bear",
"pos": "n",
"vi": "con gấu",
"level": "A2",
"topic": "Động vật",
"example": ""
},
{
"word": "insect",
"pos": "n",
"vi": "côn trùng",
"level": "A2",
"topic": "Động vật",
"example": ""
},
{
"word": "day",
"pos": "n",
"vi": "ngày",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "week",
"pos": "n",
"vi": "tuần",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "month",
"pos": "n",
"vi": "tháng",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "year",
"pos": "n",
"vi": "năm",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "morning",
"pos": "n",
"vi": "buổi sáng",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "afternoon",
"pos": "n",
"vi": "buổi chiều",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "evening",
"pos": "n",
"vi": "buổi tối",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "night",
"pos": "n",
"vi": "ban đêm",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "today",
"pos": "n",
"vi": "hôm nay",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "tomorrow",
"pos": "n",
"vi": "ngày mai",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "yesterday",
"pos": "n",
"vi": "hôm qua",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "weekend",
"pos": "n",
"vi": "cuối tuần",
"level": "A1",
"topic": "Thời gian",
"example": "What do you do at the weekend?"
},
{
"word": "hour",
"pos": "n",
"vi": "giờ, tiếng",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "minute",
"pos": "n",
"vi": "phút",
"level": "A1",
"topic": "Thời gian",
"example": ""
},
{
"word": "century",
"pos": "n",
"vi": "thế kỷ",
"level": "A2",
"topic": "Thời gian",
"example": ""
},
{
"word": "future",
"pos": "n",
"vi": "tương lai",
"level": "A2",
"topic": "Thời gian",
"example": ""
},
{
"word": "past",
"pos": "n",
"vi": "quá khứ",
"level": "A2",
"topic": "Thời gian",
"example": ""
},
{
"word": "birthday",
"pos": "n",
"vi": "sinh nhật",
"level": "A1",
"topic": "Thời gian",
"example": "Happy birthday to you!"
},
{
"word": "red",
"pos": "adj",
"vi": "màu đỏ",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "blue",
"pos": "adj",
"vi": "màu xanh dương",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "green",
"pos": "adj",
"vi": "màu xanh lá",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "yellow",
"pos": "adj",
"vi": "màu vàng",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "black",
"pos": "adj",
"vi": "màu đen",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "white",
"pos": "adj",
"vi": "màu trắng",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "pink",
"pos": "adj",
"vi": "màu hồng",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "brown",
"pos": "adj",
"vi": "màu nâu",
"level": "A1",
"topic": "Màu sắc",
"example": ""
},
{
"word": "purple",
"pos": "adj",
"vi": "màu tím",
"level": "A2",
"topic": "Màu sắc",
"example": ""
},
{
"word": "grey",
"pos": "adj",
"vi": "màu xám",
"level": "A2",
"topic": "Màu sắc",
"example": ""
},
{
"word": "orange",
"pos": "adj",
"vi": "màu cam",
"level": "A2",
"topic": "Màu sắc",
"example": ""
},
{
"word": "doctor",
"pos": "n",
"vi": "bác sĩ",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "nurse",
"pos": "n",
"vi": "y tá",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "farmer",
"pos": "n",
"vi": "nông dân",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "driver",
"pos": "n",
"vi": "tài xế",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "police officer",
"pos": "n",
"vi": "cảnh sát",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "cook",
"pos": "n",
"vi": "đầu bếp",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "job",
"pos": "n",
"vi": "công việc",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "office",
"pos": "n",
"vi": "văn phòng",
"level": "A1",
"topic": "Công việc",
"example": ""
},
{
"word": "engineer",
"pos": "n",
"vi": "kỹ sư",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "lawyer",
"pos": "n",
"vi": "luật sư",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "manager",
"pos": "n",
"vi": "quản lý",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "salary",
"pos": "n",
"vi": "tiền lương",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "meeting",
"pos": "n",
"vi": "cuộc họp",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "customer",
"pos": "n",
"vi": "khách hàng",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "colleague",
"pos": "n",
"vi": "đồng nghiệp",
"level": "A2",
"topic": "Công việc",
"example": ""
},
{
"word": "sun",
"pos": "n",
"vi": "mặt trời",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "rain",
"pos": "n",
"vi": "mưa",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "snow",
"pos": "n",
"vi": "tuyết",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "wind",
"pos": "n",
"vi": "gió",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "cloud",
"pos": "n",
"vi": "đám mây",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "weather",
"pos": "n",
"vi": "thời tiết",
"level": "A1",
"topic": "Thời tiết",
"example": "The weather is nice today."
},
{
"word": "summer",
"pos": "n",
"vi": "mùa hè",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "winter",
"pos": "n",
"vi": "mùa đông",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "spring",
"pos": "n",
"vi": "mùa xuân",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "autumn",
"pos": "n",
"vi": "mùa thu",
"level": "A2",
"topic": "Thời tiết",
"example": ""
},
{
"word": "storm",
"pos": "n",
"vi": "cơn bão",
"level": "A2",
"topic": "Thời tiết",
"example": ""
},
{
"word": "temperature",
"pos": "n",
"vi": "nhiệt độ",
"level": "A2",
"topic": "Thời tiết",
"example": ""
},
{
"word": "foggy",
"pos": "adj",
"vi": "có sương mù",
"level": "A2",
"topic": "Thời tiết",
"example": ""
},
{
"word": "sunny",
"pos": "adj",
"vi": "có nắng",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "rainy",
"pos": "adj",
"vi": "có mưa",
"level": "A1",
"topic": "Thời tiết",
"example": ""
},
{
"word": "car",
"pos": "n",
"vi": "xe ô tô",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "bus",
"pos": "n",
"vi": "xe buýt",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "bike",
"pos": "n",
"vi": "xe đạp",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "train",
"pos": "n",
"vi": "tàu hỏa",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "plane",
"pos": "n",
"vi": "máy bay",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "boat",
"pos": "n",
"vi": "con thuyền",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "taxi",
"pos": "n",
"vi": "xe taxi",
"level": "A1",
"topic": "Di chuyển",
"example": ""
},
{
"word": "motorbike",
"pos": "n",
"vi": "xe máy",
"level": "A2",
"topic": "Di chuyển",
"example": ""
},
{
"word": "ticket",
"pos": "n",
"vi": "vé",
"level": "A2",
"topic": "Di chuyển",
"example": "I bought a ticket for the concert."
},
{
"word": "airport",
"pos": "n",
"vi": "sân bay",
"level": "A2",
"topic": "Di chuyển",
"example": "We arrived at the airport early."
},
{
"word": "station",
"pos": "n",
"vi": "nhà ga, bến xe",
"level": "A2",
"topic": "Di chuyển",
"example": ""
},
{
"word": "journey",
"pos": "n",
"vi": "chuyến đi",
"level": "A2",
"topic": "Di chuyển",
"example": ""
},
{
"word": "passport",
"pos": "n",
"vi": "hộ chiếu",
"level": "A2",
"topic": "Di chuyển",
"example": ""
},
{
"word": "shirt",
"pos": "n",
"vi": "áo sơ mi",
"level": "A1",
"topic": "Quần áo",
"example": ""
},
{
"word": "dress",
"pos": "n",
"vi": "váy liền",
"level": "A1",
"topic": "Quần áo",
"example": ""
},
{
"word": "shoes",
"pos": "n",
"vi": "giày",
"level": "A1",
"topic": "Quần áo",
"example": ""
},
{
"word": "hat",
"pos": "n",
"vi": "mũ",
"level": "A1",
"topic": "Quần áo",
"example": ""
},
{
"word": "trousers",
"pos": "n",
"vi": "quần dài",
"level": "A1",
"topic": "Quần áo",
"example": ""
},
{
"word": "jacket",
"pos": "n",
"vi": "áo khoác",
"level": "A2",
"topic": "Quần áo",
"example": ""
},
{
"word": "socks",
"pos": "n",
"vi": "tất, vớ",
"level": "A2",
"topic": "Quần áo",
"example": ""
},
{
"word": "skirt",
"pos": "n",
"vi": "chân váy",
"level": "A2",
"topic": "Quần áo",
"example": ""
},
{
"word": "gloves",
"pos": "n",
"vi": "găng tay",
"level": "A2",
"topic": "Quần áo",
"example": ""
},
{
"word": "happy",
"pos": "adj",
"vi": "vui vẻ",
"level": "A1",
"topic": "Cảm xúc",
"example": "I am happy to see you."
},
{
"word": "sad",
"pos": "adj",
"vi": "buồn",
"level": "A1",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "angry",
"pos": "adj",
"vi": "tức giận",
"level": "A1",
"topic": "Cảm xúc",
"example": "Dad was angry with me."
},
{
"word": "tired",
"pos": "adj",
"vi": "mệt mỏi",
"level": "A1",
"topic": "Cảm xúc",
"example": "I am tired after work."
},
{
"word": "hungry",
"pos": "adj",
"vi": "đói",
"level": "A1",
"topic": "Cảm xúc",
"example": "I am hungry. Let's eat!"
},
{
"word": "thirsty",
"pos": "adj",
"vi": "khát",
"level": "A1",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "afraid",
"pos": "adj",
"vi": "sợ hãi",
"level": "A2",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "bored",
"pos": "adj",
"vi": "chán",
"level": "A2",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "excited",
"pos": "adj",
"vi": "hào hứng",
"level": "A2",
"topic": "Cảm xúc",
"example": "We are excited about the trip."
},
{
"word": "worried",
"pos": "adj",
"vi": "lo lắng",
"level": "A2",
"topic": "Cảm xúc",
"example": "She is worried about her exam."
},
{
"word": "surprised",
"pos": "adj",
"vi": "ngạc nhiên",
"level": "A2",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "proud",
"pos": "adj",
"vi": "tự hào",
"level": "A2",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "nervous",
"pos": "adj",
"vi": "hồi hộp",
"level": "A2",
"topic": "Cảm xúc",
"example": ""
},
{
"word": "go",
"pos": "v",
"vi": "đi",
"level": "A1",
"topic": "Hành động",
"example": "We go to school by bus."
},
{
"word": "come",
"pos": "v",
"vi": "đến",
"level": "A1",
"topic": "Hành động",
"example": "Can you come to my party?"
},
{
"word": "eat",
"pos": "v",
"vi": "ăn",
"level": "A1",
"topic": "Hành động",
"example": "I eat rice every day."
},
{
"word": "drink",
"pos": "v",
"vi": "uống",
"level": "A1",
"topic": "Hành động",
"example": "Please drink more water."
},
{
"word": "sleep",
"pos": "v",
"vi": "ngủ",
"level": "A1",
"topic": "Hành động",
"example": "Babies sleep a lot."
},
{
"word": "read",
"pos": "v",
"vi": "đọc",
"level": "A1",
"topic": "Hành động",
"example": "I read a book before bed."
},
{
"word": "write",
"pos": "v",
"vi": "viết",
"level": "A1",
"topic": "Hành động",
"example": "Please write your name here."
},
{
"word": "listen",
"pos": "v",
"vi": "nghe",
"level": "A1",
"topic": "Hành động",
"example": "Listen to the teacher, please."
},
{
"word": "speak",
"pos": "v",
"vi": "nói",
"level": "A1",
"topic": "Hành động",
"example": "Can you speak English?"
},
{
"word": "run",
"pos": "v",
"vi": "chạy",
"level": "A1",
"topic": "Hành động",
"example": "I run in the park every morning."
},
{
"word": "walk",
"pos": "v",
"vi": "đi bộ",
"level": "A1",
"topic": "Hành động",
"example": "We walk to the market."
},
{
"word": "swim",
"pos": "v",
"vi": "bơi",
"level": "A1",
"topic": "Hành động",
"example": "Fish swim in the river."
},
{
"word": "play",
"pos": "v",
"vi": "chơi",
"level": "A1",
"topic": "Hành động",
"example": "The children play football after school."
},
{
"word": "open",
"pos": "v",
"vi": "mở",
"level": "A1",
"topic": "Hành động",
"example": "Please open the window."
},
{
"word": "close",
"pos": "v",
"vi": "đóng",
"level": "A1",
"topic": "Hành động",
"example": "Close the door, please."
},
{
"word": "buy",
"pos": "v",
"vi": "mua",
"level": "A1",
"topic": "Hành động",
"example": "I want to buy a new bag."
},
{
"word": "give",
"pos": "v",
"vi": "cho, đưa",
"level": "A1",
"topic": "Hành động",
"example": ""
},
{
"word": "take",
"pos": "v",
"vi": "lấy, cầm",
"level": "A1",
"topic": "Hành động",
"example": ""
},
{
"word": "help",
"pos": "v",
"vi": "giúp đỡ",
"level": "A1",
"topic": "Hành động",
"example": "Can you help me with my homework?"
},
{
"word": "cook",
"pos": "v",
"vi": "nấu ăn",
"level": "A1",
"topic": "Hành động",
"example": ""
},
{
"word": "learn",
"pos": "v",
"vi": "học",
"level": "A1",
"topic": "Hành động",
"example": "We learn English at school."
},
{
"word": "sing",
"pos": "v",
"vi": "hát",
"level": "A1",
"topic": "Hành động",
"example": "She likes to sing songs."
},
{
"word": "dance",
"pos": "v",
"vi": "nhảy múa",
"level": "A1",
"topic": "Hành động",
"example": ""
},
{
"word": "watch",
"pos": "v",
"vi": "xem",
"level": "A1",
"topic": "Hành động",
"example": "We watch TV in the evening."
},
{
"word": "borrow",
"pos": "v",
"vi": "mượn",
"level": "A2",
"topic": "Hành động",
"example": "Can I borrow your pen?"
},
{
"word": "lend",
"pos": "v",
"vi": "cho mượn",
"level": "A2",
"topic": "Hành động",
"example": "Could you lend me some money?"
},
{
"word": "return",
"pos": "v",
"vi": "trả lại",
"level": "A2",
"topic": "Hành động",
"example": ""
},
{
"word": "forget",
"pos": "v",
"vi": "quên",
"level": "A2",
"topic": "Hành động",
"example": "Don't forget your keys!"
},
{
"word": "remember",
"pos": "v",
"vi": "nhớ",
"level": "A2",
"topic": "Hành động",
"example": "I can't remember his name."
},
{
"word": "explain",
"pos": "v",
"vi": "giải thích",
"level": "A2",
"topic": "Hành động",
"example": "Can you explain this word?"
},
{
"word": "decide",
"pos": "v",
"vi": "quyết định",
"level": "A2",
"topic": "Hành động",
"example": "I can't decide what to eat."
},
{
"word": "arrive",
"pos": "v",
"vi": "đến nơi",
"level": "A2",
"topic": "Hành động",
"example": "The train will arrive at six."
},
{
"word": "travel",
"pos": "v",
"vi": "đi du lịch",
"level": "A2",
"topic": "Hành động",
"example": "I want to travel around the world."
},
{
"word": "carry",
"pos": "v",
"vi": "mang, xách",
"level": "A2",
"topic": "Hành động",
"example": "Can you carry this box?"
},
{
"word": "build",
"pos": "v",
"vi": "xây dựng",
"level": "A2",
"topic": "Hành động",
"example": ""
},
{
"word": "choose",
"pos": "v",
"vi": "lựa chọn",
"level": "A2",
"topic": "Hành động",
"example": "Choose the correct answer."
},
{
"word": "win",
"pos": "v",
"vi": "thắng",
"level": "A2",
"topic": "Hành động",
"example": "Our team will win the game."
},
{
"word": "lose",
"pos": "v",
"vi": "thua, đánh mất",
"level": "A2",
"topic": "Hành động",
"example": ""
},
{
"word": "invite",
"pos": "v",
"vi": "mời",
"level": "A2",
"topic": "Hành động",
"example": "I want to invite you to dinner."
},
{
"word": "agree",
"pos": "v",
"vi": "đồng ý",
"level": "A2",
"topic": "Hành động",
"example": "I agree with you."
},
{
"word": "prepare",
"pos": "v",
"vi": "chuẩn bị",
"level": "A2",
"topic": "Hành động",
"example": "Mum will prepare dinner tonight."
},
{
"word": "repair",
"pos": "v",
"vi": "sửa chữa",
"level": "A2",
"topic": "Hành động",
"example": "He can repair old bikes."
},
{
"word": "practise",
"pos": "v",
"vi": "luyện tập",
"level": "A2",
"topic": "Hành động",
"example": "You need to practise every day."
},
{
"word": "big",
"pos": "adj",
"vi": "to, lớn",
"level": "A1",
"topic": "Mô tả",
"example": "They live in a big house."
},
{
"word": "small",
"pos": "adj",
"vi": "nhỏ",
"level": "A1",
"topic": "Mô tả",
"example": "My room is small but nice."
},
{
"word": "tall",
"pos": "adj",
"vi": "cao",
"level": "A1",
"topic": "Mô tả",
"example": "My brother is very tall."
},
{
"word": "short",
"pos": "adj",
"vi": "thấp, ngắn",
"level": "A1",
"topic": "Mô tả",
"example": ""
},
{
"word": "long",
"pos": "adj",
"vi": "dài",
"level": "A1",
"topic": "Mô tả",
"example": ""
},
{
"word": "old",
"pos": "adj",
"vi": "cũ, già",
"level": "A1",
"topic": "Mô tả",
"example": ""
},
{
"word": "new",
"pos": "adj",
"vi": "mới",
"level": "A1",
"topic": "Mô tả",
"example": ""
},
{
"word": "young",
"pos": "adj",
"vi": "trẻ",
"level": "A1",
"topic": "Mô tả",
"example": ""
},
{
"word": "hot",
"pos": "adj",
"vi": "nóng",
"level": "A1",
"topic": "Mô tả",
"example": "It is very hot today."
},
{
"word": "cold",
"pos": "adj",
"vi": "lạnh",
"level": "A1",
"topic": "Mô tả",
"example": "The water is too cold."
},
{
"word": "fast",
"pos": "adj",
"vi": "nhanh",
"level": "A1",
"topic": "Mô tả",
"example": "This car is very fast."
},
{
"word": "slow",
"pos": "adj",
"vi": "chậm",
"level": "A1",
"topic": "Mô tả",
"example": ""
},
{
"word": "easy",
"pos": "adj",
"vi": "dễ",
"level": "A1",
"topic": "Mô tả",
"example": "The test was easy."
},
{
"word": "difficult",
"pos": "adj",
"vi": "khó",
"level": "A1",
"topic": "Mô tả",
"example": "Maths is difficult for me."
},
{
"word": "beautiful",
"pos": "adj",
"vi": "đẹp",
"level": "A1",
"topic": "Mô tả",
"example": "What a beautiful flower!"
},
{
"word": "cheap",
"pos": "adj",
"vi": "rẻ",
"level": "A1",
"topic": "Mô tả",
"example": "These shoes are cheap."
},
{
"word": "expensive",
"pos": "adj",
"vi": "đắt",
"level": "A1",
"topic": "Mô tả",
"example": "This watch is too expensive."
},
{
"word": "clean",
"pos": "adj",
"vi": "sạch sẽ",
"level": "A1",
"topic": "Mô tả",
"example": "Keep your room clean."
},
{
"word": "dirty",
"pos": "adj",
"vi": "bẩn",
"level": "A1",
"topic": "Mô tả",
"example": "My shoes are dirty."
},
{
"word": "heavy",
"pos": "adj",
"vi": "nặng",
"level": "A2",
"topic": "Mô tả",
"example": "This bag is very heavy."
},
{
"word": "light",
"pos": "adj",
"vi": "nhẹ",
"level": "A2",
"topic": "Mô tả",
"example": ""
},
{
"word": "dangerous",
"pos": "adj",
"vi": "nguy hiểm",
"level": "A2",
"topic": "Mô tả",
"example": "It is dangerous to swim here."
},
{
"word": "quiet",
"pos": "adj",
"vi": "yên tĩnh",
"level": "A2",
"topic": "Mô tả",
"example": "The library is very quiet."
},
{
"word": "noisy",
"pos": "adj",
"vi": "ồn ào",
"level": "A2",
"topic": "Mô tả",
"example": "The street is noisy at night."
},
{
"word": "friendly",
"pos": "adj",
"vi": "thân thiện",
"level": "A2",
"topic": "Mô tả",
"example": "Our neighbours are friendly."
},
{
"word": "famous",
"pos": "adj",
"vi": "nổi tiếng",
"level": "A2",
"topic": "Mô tả",
"example": "She is a famous singer."
},
{
"word": "modern",
"pos": "adj",
"vi": "hiện đại",
"level": "A2",
"topic": "Mô tả",
"example": ""
},
{
"word": "comfortable",
"pos": "adj",
"vi": "thoải mái",
"level": "A2",
"topic": "Mô tả",
"example": ""
},
{
"word": "crowded",
"pos": "adj",
"vi": "đông đúc",
"level": "A2",
"topic": "Mô tả",
"example": "The bus was very crowded."
},
{
"word": "empty",
"pos": "adj",
"vi": "trống rỗng",
"level": "A2",
"topic": "Mô tả",
"example": ""
},
{
"word": "honest",
"pos": "adj",
"vi": "trung thực",
"level": "A2",
"topic": "Mô tả",
"example": ""
},
{
"word": "lazy",
"pos": "adj",
"vi": "lười biếng",
"level": "A2",
"topic": "Mô tả",
"example": ""
},
{
"word": "shop",
"pos": "n",
"vi": "cửa hàng",
"level": "A1",
"topic": "Mua sắm",
"example": ""
},
{
"word": "money",
"pos": "n",
"vi": "tiền",
"level": "A1",
"topic": "Mua sắm",
"example": ""
},
{
"word": "price",
"pos": "n",
"vi": "giá cả",
"level": "A1",
"topic": "Mua sắm",
"example": ""
},
{
"word": "market",
"pos": "n",
"vi": "chợ",
"level": "A1",
"topic": "Mua sắm",
"example": ""
},
{
"word": "bag",
"pos": "n",
"vi": "cái túi",
"level": "A1",
"topic": "Mua sắm",
"example": ""
},
{
"word": "supermarket",
"pos": "n",
"vi": "siêu thị",
"level": "A2",
"topic": "Mua sắm",
"example": ""
},
{
"word": "receipt",
"pos": "n",
"vi": "hóa đơn",
"level": "A2",
"topic": "Mua sắm",
"example": ""
},
{
"word": "discount",
"pos": "n",
"vi": "giảm giá",
"level": "A2",
"topic": "Mua sắm",
"example": ""
},
{
"word": "cash",
"pos": "n",
"vi": "tiền mặt",
"level": "A2",
"topic": "Mua sắm",
"example": ""
},
{
"word": "size",
"pos": "n",
"vi": "kích cỡ",
"level": "A2",
"topic": "Mua sắm",
"example": ""
},
{
"word": "hospital",
"pos": "n",
"vi": "bệnh viện",
"level": "A1",
"topic": "Sức khỏe",
"example": "My aunt works in a hospital."
},
{
"word": "medicine",
"pos": "n",
"vi": "thuốc",
"level": "A2",
"topic": "Sức khỏe",
"example": "Take this medicine twice a day."
},
{
"word": "headache",
"pos": "n",
"vi": "đau đầu",
"level": "A2",
"topic": "Sức khỏe",
"example": ""
},
{
"word": "fever",
"pos": "n",
"vi": "cơn sốt",
"level": "A2",
"topic": "Sức khỏe",
"example": ""
},
{
"word": "cough",
"pos": "n",
"vi": "ho",
"level": "A2",
"topic": "Sức khỏe",
"example": ""
},
{
"word": "pharmacy",
"pos": "n",
"vi": "hiệu thuốc",
"level": "A2",
"topic": "Sức khỏe",
"example": ""
},
{
"word": "exercise",
"pos": "n",
"vi": "bài tập thể dục",
"level": "A2",
"topic": "Sức khỏe",
"example": ""
},
{
"word": "street",
"pos": "n",
"vi": "đường phố",
"level": "A1",
"topic": "Thành phố",
"example": ""
},
{
"word": "city",
"pos": "n",
"vi": "thành phố",
"level": "A1",
"topic": "Thành phố",
"example": ""
},
{
"word": "park",
"pos": "n",
"vi": "công viên",
"level": "A1",
"topic": "Thành phố",
"example": ""
},
{
"word": "bank",
"pos": "n",
"vi": "ngân hàng",
"level": "A1",
"topic": "Thành phố",
"example": ""
},
{
"word": "restaurant",
"pos": "n",
"vi": "nhà hàng",
"level": "A1",
"topic": "Thành phố",
"example": ""
},
{
"word": "cinema",
"pos": "n",
"vi": "rạp chiếu phim",
"level": "A1",
"topic": "Thành phố",
"example": ""
},
{
"word": "village",
"pos": "n",
"vi": "ngôi làng",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "bridge",
"pos": "n",
"vi": "cây cầu",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "museum",
"pos": "n",
"vi": "bảo tàng",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "post office",
"pos": "n",
"vi": "bưu điện",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "traffic",
"pos": "n",
"vi": "giao thông",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "building",
"pos": "n",
"vi": "tòa nhà",
"level": "A2",
"topic": "Thành phố",
"example": ""
},
{
"word": "always",
"pos": "adv",
"vi": "luôn luôn",
"level": "A1",
"topic": "Tần suất",
"example": "I always brush my teeth."
},
{
"word": "usually",
"pos": "adv",
"vi": "thường xuyên",
"level": "A1",
"topic": "Tần suất",
"example": "I usually get up at six."
},
{
"word": "sometimes",
"pos": "adv",
"vi": "thỉnh thoảng",
"level": "A1",
"topic": "Tần suất",
"example": "I sometimes go swimming."
},
{
"word": "never",
"pos": "adv",
"vi": "không bao giờ",
"level": "A1",
"topic": "Tần suất",
"example": "He never eats meat."
},
{
"word": "often",
"pos": "adv",
"vi": "hay, thường",
"level": "A2",
"topic": "Tần suất",
"example": "We often play chess together."
},
{
"word": "rarely",
"pos": "adv",
"vi": "hiếm khi",
"level": "A2",
"topic": "Tần suất",
"example": ""
},
{
"word": "quickly",
"pos": "adv",
"vi": "một cách nhanh chóng",
"level": "A2",
"topic": "Cách thức",
"example": "He ran quickly to the bus."
},
{
"word": "carefully",
"pos": "adv",
"vi": "một cách cẩn thận",
"level": "A2",
"topic": "Cách thức",
"example": "Please drive carefully."
},
{
"word": "umbrella",
"pos": "n",
"vi": "cái ô",
"level": "A1",
"topic": "Thời tiết",
"example": "Take an umbrella. It will rain."
},
{
"word": "achieve",
"pos": "v",
"vi": "đạt được",
"level": "B1",
"topic": "Hành động",
"example": "She worked hard to achieve her goals."
},
{
"word": "admire",
"pos": "v",
"vi": "ngưỡng mộ",
"level": "B1",
"topic": "Cảm xúc",
"example": "I really admire my teacher for her patience."
},
{
"word": "advise",
"pos": "v",
"vi": "khuyên",
"level": "B1",
"topic": "Hành động",
"example": "The doctor will advise you to rest."
},
{
"word": "afford",
"pos": "v",
"vi": "đủ tiền mua",
"level": "B1",
"topic": "Mua sắm",
"example": "We can't afford a new car this year."
},
{
"word": "allow",
"pos": "v",
"vi": "cho phép",
"level": "B1",
"topic": "Hành động",
"example": "My parents allow me to stay out until ten."
},
{
"word": "apologize",
"pos": "v",
"vi": "xin lỗi",
"level": "B1",
"topic": "Hành động",
"example": "You should apologize to your sister."
},
{
"word": "appear",
"pos": "v",
"vi": "xuất hiện",
"level": "B1",
"topic": "Hành động",
"example": "A rainbow will appear after the rain."
},
{
"word": "argue",
"pos": "v",
"vi": "cãi nhau",
"level": "B1",
"topic": "Hành động",
"example": "My brothers often argue about football."
},
{
"word": "attend",
"pos": "v",
"vi": "tham dự",
"level": "B1",
"topic": "Giáo dục",
"example": "All students must attend the meeting."
},
{
"word": "avoid",
"pos": "v",
"vi": "tránh",
"level": "B1",
"topic": "Hành động",
"example": "Try to avoid sugary drinks."
},
{
"word": "belong",
"pos": "v",
"vi": "thuộc về",
"level": "B1",
"topic": "Hành động",
"example": "This bag doesn't belong to me."
},
{
"word": "complain",
"pos": "v",
"vi": "phàn nàn",
"level": "B1",
"topic": "Hành động",
"example": "Customers often complain about the slow service."
},
{
"word": "compare",
"pos": "v",
"vi": "so sánh",
"level": "B1",
"topic": "Tư duy",
"example": "Don't compare yourself to others."
},
{
"word": "consider",
"pos": "v",
"vi": "cân nhắc",
"level": "B1",
"topic": "Tư duy",
"example": "Please consider my offer carefully."
},
{
"word": "continue",
"pos": "v",
"vi": "tiếp tục",
"level": "B1",
"topic": "Hành động",
"example": "Let's continue the lesson after lunch."
},
{
"word": "deliver",
"pos": "v",
"vi": "giao hàng",
"level": "B1",
"topic": "Công việc",
"example": "They deliver pizza until midnight."
},
{
"word": "describe",
"pos": "v",
"vi": "mô tả",
"level": "B1",
"topic": "Tư duy",
"example": "Can you describe the man you saw?"
},
{
"word": "destroy",
"pos": "v",
"vi": "phá hủy",
"level": "B1",
"topic": "Môi trường",
"example": "The storm will destroy many houses."
},
{
"word": "develop",
"pos": "v",
"vi": "phát triển",
"level": "B1",
"topic": "Kinh tế",
"example": "The city plans to develop its tourism."
},
{
"word": "disappear",
"pos": "v",
"vi": "biến mất",
"level": "B1",
"topic": "Hành động",
"example": "My keys seem to disappear every morning."
},
{
"word": "encourage",
"pos": "v",
"vi": "khuyến khích",
"level": "B1",
"topic": "Giáo dục",
"example": "Teachers encourage students to ask questions."
},
{
"word": "escape",
"pos": "v",
"vi": "trốn thoát",
"level": "B1",
"topic": "Hành động",
"example": "The bird tried to escape from its cage."
},
{
"word": "expect",
"pos": "v",
"vi": "mong đợi",
"level": "B1",
"topic": "Tư duy",
"example": "I expect the package to arrive tomorrow."
},
{
"word": "experience",
"pos": "n",
"vi": "kinh nghiệm",
"level": "B1",
"topic": "Công việc",
"example": "She has five years of experience in teaching."
},
{
"word": "improve",
"pos": "v",
"vi": "cải thiện",
"level": "B1",
"topic": "Giáo dục",
"example": "Reading every day will improve your English."
},
{
"word": "include",
"pos": "v",
"vi": "bao gồm",
"level": "B1",
"topic": "Hành động",
"example": "The price does include breakfast."
},
{
"word": "increase",
"pos": "v",
"vi": "tăng lên",
"level": "B1",
"topic": "Kinh tế",
"example": "Prices increase every year."
},
{
"word": "introduce",
"pos": "v",
"vi": "giới thiệu",
"level": "B1",
"topic": "Hành động",
"example": "Let me introduce my friend Lan."
},
{
"word": "manage",
"pos": "v",
"vi": "xoay xở, quản lý",
"level": "B1",
"topic": "Công việc",
"example": "She can manage a team of twenty people."
},
{
"word": "mention",
"pos": "v",
"vi": "nhắc đến",
"level": "B1",
"topic": "Hành động",
"example": "Did he mention the party to you?"
},
{
"word": "notice",
"pos": "v",
"vi": "để ý",
"level": "B1",
"topic": "Tư duy",
"example": "Did you notice her new haircut?"
},
{
"word": "offer",
"pos": "v",
"vi": "đề nghị",
"level": "B1",
"topic": "Hành động",
"example": "They offer free coffee to every guest."
},
{
"word": "organize",
"pos": "v",
"vi": "tổ chức",
"level": "B1",
"topic": "Công việc",
"example": "We need to organize a birthday party."
},
{
"word": "pollute",
"pos": "v",
"vi": "gây ô nhiễm",
"level": "B1",
"topic": "Môi trường",
"example": "Factories pollute the river every day."
},
{
"word": "predict",
"pos": "v",
"vi": "dự đoán",
"level": "B1",
"topic": "Tư duy",
"example": "Nobody can predict the future."
},
{
"word": "pretend",
"pos": "v",
"vi": "giả vờ",
"level": "B1",
"topic": "Hành động",
"example": "The kids pretend to be pirates."
},
{
"word": "protect",
"pos": "v",
"vi": "bảo vệ",
"level": "B1",
"topic": "Môi trường",
"example": "We must protect wild animals."
},
{
"word": "recognize",
"pos": "v",
"vi": "nhận ra",
"level": "B1",
"topic": "Tư duy",
"example": "I didn't recognize you with glasses."
},
{
"word": "recommend",
"pos": "v",
"vi": "giới thiệu, gợi ý",
"level": "B1",
"topic": "Hành động",
"example": "Can you recommend a good book?"
},
{
"word": "reduce",
"pos": "v",
"vi": "giảm bớt",
"level": "B1",
"topic": "Môi trường",
"example": "We should reduce plastic waste."
},
{
"word": "refuse",
"pos": "v",
"vi": "từ chối",
"level": "B1",
"topic": "Hành động",
"example": "He will refuse to answer that question."
},
{
"word": "replace",
"pos": "v",
"vi": "thay thế",
"level": "B1",
"topic": "Hành động",
"example": "You need to replace the old battery."
},
{
"word": "rescue",
"pos": "v",
"vi": "giải cứu",
"level": "B1",
"topic": "Hành động",
"example": "Firefighters came to rescue the cat."
},
{
"word": "respect",
"pos": "v",
"vi": "tôn trọng",
"level": "B1",
"topic": "Xã hội",
"example": "We should respect older people."
},
{
"word": "share",
"pos": "v",
"vi": "chia sẻ",
"level": "B1",
"topic": "Xã hội",
"example": "Children learn to share their toys."
},
{
"word": "solve",
"pos": "v",
"vi": "giải quyết",
"level": "B1",
"topic": "Tư duy",
"example": "Can you solve this math problem?"
},
{
"word": "succeed",
"pos": "v",
"vi": "thành công",
"level": "B1",
"topic": "Công việc",
"example": "If you try hard, you will succeed."
},
{
"word": "suggest",
"pos": "v",
"vi": "gợi ý",
"level": "B1",
"topic": "Hành động",
"example": "I suggest that we leave early."
},
{
"word": "support",
"pos": "v",
"vi": "ủng hộ",
"level": "B1",
"topic": "Xã hội",
"example": "My family will always support me."
},
{
"word": "waste",
"pos": "v",
"vi": "lãng phí",
"level": "B1",
"topic": "Môi trường",
"example": "Don't waste water when you brush your teeth."
},
{
"word": "advantage",
"pos": "n",
"vi": "lợi thế",
"level": "B1",
"topic": "Tư duy",
"example": "Speaking English is a big advantage."
},
{
"word": "advertisement",
"pos": "n",
"vi": "quảng cáo",
"level": "B1",
"topic": "Kinh tế",
"example": "I saw an advertisement for a new phone."
},
{
"word": "attitude",
"pos": "n",
"vi": "thái độ",
"level": "B1",
"topic": "Xã hội",
"example": "She has a positive attitude to life."
},
{
"word": "career",
"pos": "n",
"vi": "sự nghiệp",
"level": "B1",
"topic": "Công việc",
"example": "He wants a career in medicine."
},
{
"word": "challenge",
"pos": "n",
"vi": "thử thách",
"level": "B1",
"topic": "Tư duy",
"example": "Learning a new language is a challenge."
},
{
"word": "competition",
"pos": "n",
"vi": "cuộc thi",
"level": "B1",
"topic": "Giáo dục",
"example": "She won first prize in the competition."
},
{
"word": "condition",
"pos": "n",
"vi": "điều kiện, tình trạng",
"level": "B1",
"topic": "Mô tả",
"example": "The car is in good condition."
},
{
"word": "culture",
"pos": "n",
"vi": "văn hóa",
"level": "B1",
"topic": "Xã hội",
"example": "I love learning about Japanese culture."
},
{
"word": "decision",
"pos": "n",
"vi": "quyết định",
"level": "B1",
"topic": "Tư duy",
"example": "It was a difficult decision."
},
{
"word": "degree",
"pos": "n",
"vi": "bằng đại học",
"level": "B1",
"topic": "Giáo dục",
"example": "She has a degree in economics."
},
{
"word": "environment",
"pos": "n",
"vi": "môi trường",
"level": "B1",
"topic": "Môi trường",
"example": "Plastic is bad for the environment."
},
{
"word": "equipment",
"pos": "n",
"vi": "thiết bị",
"level": "B1",
"topic": "Công nghệ",
"example": "The gym has modern equipment."
},
{
"word": "government",
"pos": "n",
"vi": "chính phủ",
"level": "B1",
"topic": "Xã hội",
"example": "The government built a new hospital."
},
{
"word": "habit",
"pos": "n",
"vi": "thói quen",
"level": "B1",
"topic": "Sức khỏe",
"example": "Reading before bed is a good habit."
},
{
"word": "information",
"pos": "n",
"vi": "thông tin",
"level": "B1",
"topic": "Công nghệ",
"example": "You can find more information online."
},
{
"word": "interview",
"pos": "n",
"vi": "cuộc phỏng vấn",
"level": "B1",
"topic": "Công việc",
"example": "I have a job interview tomorrow."
},
{
"word": "knowledge",
"pos": "n",
"vi": "kiến thức",
"level": "B1",
"topic": "Giáo dục",
"example": "Books are a great source of knowledge."
},
{
"word": "opinion",
"pos": "n",
"vi": "ý kiến",
"level": "B1",
"topic": "Tư duy",
"example": "In my opinion, the film was boring."
},
{
"word": "patient",
"pos": "n",
"vi": "bệnh nhân",
"level": "B1",
"topic": "Sức khỏe",
"example": "The doctor is talking to a patient."
},
{
"word": "pollution",
"pos": "n",
"vi": "sự ô nhiễm",
"level": "B1",
"topic": "Môi trường",
"example": "Air pollution is a big problem in cities."
},
{
"word": "population",
"pos": "n",
"vi": "dân số",
"level": "B1",
"topic": "Xã hội",
"example": "The population of Vietnam is about 100 million."
},
{
"word": "problem",
"pos": "n",
"vi": "vấn đề",
"level": "B1",
"topic": "Tư duy",
"example": "We have a small problem with the computer."
},
{
"word": "relationship",
"pos": "n",
"vi": "mối quan hệ",
"level": "B1",
"topic": "Xã hội",
"example": "They have a good relationship with their neighbours."
},
{
"word": "research",
"pos": "n",
"vi": "nghiên cứu",
"level": "B1",
"topic": "Khoa học",
"example": "Scientists are doing research on the virus."
},
{
"word": "skill",
"pos": "n",
"vi": "kỹ năng",
"level": "B1",
"topic": "Công việc",
"example": "Cooking is a useful skill."
},
{
"word": "solution",
"pos": "n",
"vi": "giải pháp",
"level": "B1",
"topic": "Tư duy",
"example": "We need to find a solution quickly."
},
{
"word": "technology",
"pos": "n",
"vi": "công nghệ",
"level": "B1",
"topic": "Công nghệ",
"example": "Technology changes our lives every day."
},
{
"word": "tradition",
"pos": "n",
"vi": "truyền thống",
"level": "B1",
"topic": "Xã hội",
"example": "Giving lucky money at Tet is a tradition."
},
{
"word": "advice",
"pos": "n",
"vi": "lời khuyên",
"level": "B1",
"topic": "Xã hội",
"example": "Thank you for your advice."
},
{
"word": "energy",
"pos": "n",
"vi": "năng lượng",
"level": "B1",
"topic": "Môi trường",
"example": "Solar energy is clean and cheap."
},
{
"word": "accident",
"pos": "n",
"vi": "tai nạn",
"level": "B1",
"topic": "Di chuyển",
"example": "He broke his leg in a car accident."
},
{
"word": "adventure",
"pos": "n",
"vi": "cuộc phiêu lưu",
"level": "B1",
"topic": "Di chuyển",
"example": "Our trip to the mountains was a real adventure."
},
{
"word": "audience",
"pos": "n",
"vi": "khán giả",
"level": "B1",
"topic": "Nghệ thuật",
"example": "The audience clapped loudly."
},
{
"word": "mistake",
"pos": "n",
"vi": "lỗi sai",
"level": "B1",
"topic": "Giáo dục",
"example": "Everyone makes a mistake sometimes."
},
{
"word": "achievement",
"pos": "n",
"vi": "thành tích",
"level": "B1",
"topic": "Giáo dục",
"example": "Winning the prize was a great achievement."
},
{
"word": "available",
"pos": "adj",
"vi": "có sẵn",
"level": "B1",
"topic": "Mô tả",
"example": "The new phone is available in three colours."
},
{
"word": "confident",
"pos": "adj",
"vi": "tự tin",
"level": "B1",
"topic": "Cảm xúc",
"example": "She feels confident before the exam."
},
{
"word": "curious",
"pos": "adj",
"vi": "tò mò",
"level": "B1",
"topic": "Cảm xúc",
"example": "Children are curious about everything."
},
{
"word": "disappointed",
"pos": "adj",
"vi": "thất vọng",
"level": "B1",
"topic": "Cảm xúc",
"example": "I was disappointed with my test score."
},
{
"word": "embarrassed",
"pos": "adj",
"vi": "xấu hổ",
"level": "B1",
"topic": "Cảm xúc",
"example": "He felt embarrassed when he fell over."
},
{
"word": "essential",
"pos": "adj",
"vi": "thiết yếu",
"level": "B1",
"topic": "Mô tả",
"example": "Water is essential for life."
},
{
"word": "familiar",
"pos": "adj",
"vi": "quen thuộc",
"level": "B1",
"topic": "Mô tả",
"example": "Her face looks familiar."
},
{
"word": "generous",
"pos": "adj",
"vi": "hào phóng",
"level": "B1",
"topic": "Mô tả",
"example": "My uncle is very generous with gifts."
},
{
"word": "healthy",
"pos": "adj",
"vi": "khỏe mạnh",
"level": "B1",
"topic": "Sức khỏe",
"example": "Eating vegetables keeps you healthy."
},
{
"word": "independent",
"pos": "adj",
"vi": "độc lập",
"level": "B1",
"topic": "Mô tả",
"example": "She is independent and lives alone."
},
{
"word": "necessary",
"pos": "adj",
"vi": "cần thiết",
"level": "B1",
"topic": "Mô tả",
"example": "Is it necessary to book a table?"
},
{
"word": "patient",
"pos": "adj",
"vi": "kiên nhẫn",
"level": "B1",
"topic": "Mô tả",
"example": "Be patient, the bus will come soon."
},
{
"word": "polite",
"pos": "adj",
"vi": "lịch sự",
"level": "B1",
"topic": "Xã hội",
"example": "It is polite to say thank you."
},
{
"word": "popular",
"pos": "adj",
"vi": "phổ biến, được yêu thích",
"level": "B1",
"topic": "Mô tả",
"example": "Football is very popular in Vietnam."
},
{
"word": "possible",
"pos": "adj",
"vi": "có thể",
"level": "B1",
"topic": "Tư duy",
"example": "Is it possible to change my ticket?"
},
{
"word": "responsible",
"pos": "adj",
"vi": "có trách nhiệm",
"level": "B1",
"topic": "Công việc",
"example": "He is responsible for the whole project."
},
{
"word": "serious",
"pos": "adj",
"vi": "nghiêm trọng, nghiêm túc",
"level": "B1",
"topic": "Mô tả",
"example": "This is a serious problem."
},
{
"word": "traditional",
"pos": "adj",
"vi": "truyền thống",
"level": "B1",
"topic": "Xã hội",
"example": "Ao dai is a traditional dress."
},
{
"word": "valuable",
"pos": "adj",
"vi": "có giá trị",
"level": "B1",
"topic": "Mô tả",
"example": "This old watch is very valuable."
},
{
"word": "anxious",
"pos": "adj",
"vi": "lo âu",
"level": "B1",
"topic": "Cảm xúc",
"example": "She felt anxious before the interview."
},
{
"word": "brave",
"pos": "adj",
"vi": "dũng cảm",
"level": "B1",
"topic": "Mô tả",
"example": "The brave boy saved his friend."
},
{
"word": "creative",
"pos": "adj",
"vi": "sáng tạo",
"level": "B1",
"topic": "Nghệ thuật",
"example": "She is a creative designer."
},
{
"word": "delicious",
"pos": "adj",
"vi": "ngon",
"level": "B1",
"topic": "Đồ ăn",
"example": "This pho is delicious."
},
{
"word": "efficient",
"pos": "adj",
"vi": "hiệu quả",
"level": "B1",
"topic": "Công việc",
"example": "The new machine is more efficient."
},
{
"word": "unusual",
"pos": "adj",
"vi": "khác thường",
"level": "B1",
"topic": "Mô tả",
"example": "It is unusual to see snow here."
},
{
"word": "probably",
"pos": "adv",
"vi": "có lẽ",
"level": "B1",
"topic": "Tư duy",
"example": "It will probably rain tomorrow."
},
{
"word": "especially",
"pos": "adv",
"vi": "đặc biệt là",
"level": "B1",
"topic": "Tư duy",
"example": "I love fruit, especially mangoes."
},
{
"word": "recently",
"pos": "adv",
"vi": "gần đây",
"level": "B1",
"topic": "Thời gian",
"example": "I have recently started learning guitar."
},
{
"word": "immediately",
"pos": "adv",
"vi": "ngay lập tức",
"level": "B1",
"topic": "Thời gian",
"example": "Please call me immediately."
},
{
"word": "eventually",
"pos": "adv",
"vi": "cuối cùng thì",
"level": "B1",
"topic": "Thời gian",
"example": "He eventually found his keys."
},
{
"word": "suddenly",
"pos": "adv",
"vi": "đột nhiên",
"level": "B1",
"topic": "Thời gian",
"example": "Suddenly, the lights went out."
},
{
"word": "acknowledge",
"pos": "v",
"vi": "thừa nhận",
"level": "B2",
"topic": "Tư duy",
"example": "He refused to acknowledge his mistake."
},
{
"word": "adapt",
"pos": "v",
"vi": "thích nghi",
"level": "B2",
"topic": "Hành động",
"example": "Animals adapt to cold weather."
},
{
"word": "analyse",
"pos": "v",
"vi": "phân tích",
"level": "B2",
"topic": "Khoa học",
"example": "We need to analyse the data first."
},
{
"word": "anticipate",
"pos": "v",
"vi": "lường trước",
"level": "B2",
"topic": "Tư duy",
"example": "We did not anticipate so many visitors."
},
{
"word": "assess",
"pos": "v",
"vi": "đánh giá",
"level": "B2",
"topic": "Giáo dục",
"example": "Teachers assess students every term."
},
{
"word": "assume",
"pos": "v",
"vi": "cho rằng",
"level": "B2",
"topic": "Tư duy",
"example": "I assume you have already eaten."
},
{
"word": "collapse",
"pos": "v",
"vi": "sụp đổ",
"level": "B2",
"topic": "Hành động",
"example": "The old bridge may collapse in a storm."
},
{
"word": "commit",
"pos": "v",
"vi": "cam kết",
"level": "B2",
"topic": "Công việc",
"example": "We commit to finishing the project on time."
},
{
"word": "concentrate",
"pos": "v",
"vi": "tập trung",
"level": "B2",
"topic": "Giáo dục",
"example": "I can't concentrate with all this noise."
},
{
"word": "contribute",
"pos": "v",
"vi": "đóng góp",
"level": "B2",
"topic": "Xã hội",
"example": "Everyone can contribute to a cleaner city."
},
{
"word": "convince",
"pos": "v",
"vi": "thuyết phục",
"level": "B2",
"topic": "Xã hội",
"example": "She tried to convince me to join the club."
},
{
"word": "demonstrate",
"pos": "v",
"vi": "chứng minh, trình bày",
"level": "B2",
"topic": "Khoa học",
"example": "The teacher will demonstrate the experiment."
},
{
"word": "emphasize",
"pos": "v",
"vi": "nhấn mạnh",
"level": "B2",
"topic": "Tư duy",
"example": "The coach likes to emphasize teamwork."
},
{
"word": "estimate",
"pos": "v",
"vi": "ước tính",
"level": "B2",
"topic": "Kinh tế",
"example": "Experts estimate the cost at two million dollars."
},
{
"word": "evaluate",
"pos": "v",
"vi": "đánh giá, thẩm định",
"level": "B2",
"topic": "Công việc",
"example": "The manager will evaluate your work."
},
{
"word": "expand",
"pos": "v",
"vi": "mở rộng",
"level": "B2",
"topic": "Kinh tế",
"example": "The company plans to expand into Asia."
},
{
"word": "guarantee",
"pos": "v",
"vi": "đảm bảo",
"level": "B2",
"topic": "Kinh tế",
"example": "We guarantee delivery within two days."
},
{
"word": "hesitate",
"pos": "v",
"vi": "do dự",
"level": "B2",
"topic": "Cảm xúc",
"example": "Don't hesitate to ask for help."
},
{
"word": "highlight",
"pos": "v",
"vi": "làm nổi bật",
"level": "B2",
"topic": "Tư duy",
"example": "The report will highlight the main problems."
},
{
"word": "justify",
"pos": "v",
"vi": "biện minh",
"level": "B2",
"topic": "Tư duy",
"example": "How can you justify such a high price?"
},
{
"word": "negotiate",
"pos": "v",
"vi": "đàm phán",
"level": "B2",
"topic": "Kinh tế",
"example": "They will negotiate a new contract."
},
{
"word": "overcome",
"pos": "v",
"vi": "vượt qua",
"level": "B2",
"topic": "Hành động",
"example": "She worked hard to overcome her fear."
},
{
"word": "persuade",
"pos": "v",
"vi": "thuyết phục",
"level": "B2",
"topic": "Xã hội",
"example": "Nobody could persuade him to stay."
},
{
"word": "postpone",
"pos": "v",
"vi": "hoãn lại",
"level": "B2",
"topic": "Thời gian",
"example": "They had to postpone the match because of rain."
},
{
"word": "prohibit",
"pos": "v",
"vi": "cấm",
"level": "B2",
"topic": "Xã hội",
"example": "The rules prohibit smoking inside."
},
{
"word": "pursue",
"pos": "v",
"vi": "theo đuổi",
"level": "B2",
"topic": "Công việc",
"example": "She wants to pursue a career in law."
},
{
"word": "reject",
"pos": "v",
"vi": "bác bỏ",
"level": "B2",
"topic": "Hành động",
"example": "The company may reject your application."
},
{
"word": "resolve",
"pos": "v",
"vi": "giải quyết dứt điểm",
"level": "B2",
"topic": "Tư duy",
"example": "They met to resolve the conflict."
},
{
"word": "restore",
"pos": "v",
"vi": "khôi phục",
"level": "B2",
"topic": "Hành động",
"example": "Workers will restore the old temple."
},
{
"word": "sustain",
"pos": "v",
"vi": "duy trì",
"level": "B2",
"topic": "Môi trường",
"example": "We cannot sustain this level of pollution."
},
{
"word": "acquire",
"pos": "v",
"vi": "tiếp thu, có được",
"level": "B2",
"topic": "Giáo dục",
"example": "Children acquire languages quickly."
},
{
"word": "interpret",
"pos": "v",
"vi": "diễn giải",
"level": "B2",
"topic": "Tư duy",
"example": "How do you interpret this poem?"
},
{
"word": "abandon",
"pos": "v",
"vi": "bỏ rơi",
"level": "B2",
"topic": "Hành động",
"example": "Never abandon a pet on the street."
},
{
"word": "obtain",
"pos": "v",
"vi": "thu được",
"level": "B2",
"topic": "Hành động",
"example": "You must obtain a visa before you travel."
},
{
"word": "accommodation",
"pos": "n",
"vi": "chỗ ở",
"level": "B2",
"topic": "Di chuyển",
"example": "The price includes accommodation and meals."
},
{
"word": "ambition",
"pos": "n",
"vi": "hoài bão",
"level": "B2",
"topic": "Công việc",
"example": "His ambition is to become a pilot."
},
{
"word": "approach",
"pos": "n",
"vi": "cách tiếp cận",
"level": "B2",
"topic": "Tư duy",
"example": "We need a new approach to this problem."
},
{
"word": "awareness",
"pos": "n",
"vi": "nhận thức",
"level": "B2",
"topic": "Xã hội",
"example": "The campaign raised awareness of climate change."
},
{
"word": "benefit",
"pos": "n",
"vi": "lợi ích",
"level": "B2",
"topic": "Sức khỏe",
"example": "Regular exercise is a great benefit to your health."
},
{
"word": "budget",
"pos": "n",
"vi": "ngân sách",
"level": "B2",
"topic": "Kinh tế",
"example": "We have a small budget for the trip."
},
{
"word": "circumstance",
"pos": "n",
"vi": "hoàn cảnh",
"level": "B2",
"topic": "Xã hội",
"example": "Under no circumstance should you open this door."
},
{
"word": "consequence",
"pos": "n",
"vi": "hậu quả",
"level": "B2",
"topic": "Tư duy",
"example": "Every action has a consequence."
},
{
"word": "conflict",
"pos": "n",
"vi": "xung đột",
"level": "B2",
"topic": "Xã hội",
"example": "The conflict lasted for ten years."
},
{
"word": "criticism",
"pos": "n",
"vi": "lời chỉ trích",
"level": "B2",
"topic": "Xã hội",
"example": "The film received a lot of criticism."
},
{
"word": "debate",
"pos": "n",
"vi": "cuộc tranh luận",
"level": "B2",
"topic": "Giáo dục",
"example": "We had a debate about school uniforms."
},
{
"word": "emission",
"pos": "n",
"vi": "khí thải",
"level": "B2",
"topic": "Môi trường",
"example": "Cars are a major source of carbon emission."
},
{
"word": "evidence",
"pos": "n",
"vi": "bằng chứng",
"level": "B2",
"topic": "Khoa học",
"example": "There is no evidence that he stole the money."
},
{
"word": "facility",
"pos": "n",
"vi": "cơ sở vật chất",
"level": "B2",
"topic": "Giáo dục",
"example": "The school has a new sports facility."
},
{
"word": "generation",
"pos": "n",
"vi": "thế hệ",
"level": "B2",
"topic": "Xã hội",
"example": "The younger generation loves social media."
},
{
"word": "income",
"pos": "n",
"vi": "thu nhập",
"level": "B2",
"topic": "Kinh tế",
"example": "Her monthly income is quite high."
},
{
"word": "innovation",
"pos": "n",
"vi": "sự đổi mới",
"level": "B2",
"topic": "Công nghệ",
"example": "Innovation helps companies grow."
},
{
"word": "investment",
"pos": "n",
"vi": "khoản đầu tư",
"level": "B2",
"topic": "Kinh tế",
"example": "Buying a house is a good investment."
},
{
"word": "issue",
"pos": "n",
"vi": "vấn đề",
"level": "B2",
"topic": "Xã hội",
"example": "Climate change is a global issue."
},
{
"word": "obstacle",
"pos": "n",
"vi": "trở ngại",
"level": "B2",
"topic": "Tư duy",
"example": "Money is the main obstacle to studying abroad."
},
{
"word": "priority",
"pos": "n",
"vi": "ưu tiên",
"level": "B2",
"topic": "Công việc",
"example": "Safety is our top priority."
},
{
"word": "prejudice",
"pos": "n",
"vi": "định kiến",
"level": "B2",
"topic": "Xã hội",
"example": "We must fight against prejudice."
},
{
"word": "resource",
"pos": "n",
"vi": "tài nguyên",
"level": "B2",
"topic": "Môi trường",
"example": "Water is a precious resource."
},
{
"word": "strategy",
"pos": "n",
"vi": "chiến lược",
"level": "B2",
"topic": "Kinh tế",
"example": "The team needs a new strategy to win."
},
{
"word": "survey",
"pos": "n",
"vi": "cuộc khảo sát",
"level": "B2",
"topic": "Khoa học",
"example": "A survey shows that most people like the plan."
},
{
"word": "threat",
"pos": "n",
"vi": "mối đe dọa",
"level": "B2",
"topic": "Môi trường",
"example": "Plastic is a threat to sea animals."
},
{
"word": "volunteer",
"pos": "n",
"vi": "tình nguyện viên",
"level": "B2",
"topic": "Xã hội",
"example": "She works as a volunteer at the hospital."
},
{
"word": "shortage",
"pos": "n",
"vi": "sự thiếu hụt",
"level": "B2",
"topic": "Kinh tế",
"example": "There is a shortage of teachers in the area."
},
{
"word": "deadline",
"pos": "n",
"vi": "hạn chót",
"level": "B2",
"topic": "Công việc",
"example": "The deadline for the report is Friday."
},
{
"word": "recession",
"pos": "n",
"vi": "suy thoái kinh tế",
"level": "B2",
"topic": "Kinh tế",
"example": "Many people lost their jobs during the recession."
},
{
"word": "accurate",
"pos": "adj",
"vi": "chính xác",
"level": "B2",
"topic": "Mô tả",
"example": "The weather forecast was accurate."
},
{
"word": "adequate",
"pos": "adj",
"vi": "đủ, thỏa đáng",
"level": "B2",
"topic": "Mô tả",
"example": "The room has adequate space for ten people."
},
{
"word": "ambitious",
"pos": "adj",
"vi": "đầy tham vọng",
"level": "B2",
"topic": "Mô tả",
"example": "She is an ambitious young lawyer."
},
{
"word": "appropriate",
"pos": "adj",
"vi": "phù hợp",
"level": "B2",
"topic": "Mô tả",
"example": "Jeans are not appropriate for the ceremony."
},
{
"word": "competitive",
"pos": "adj",
"vi": "cạnh tranh",
"level": "B2",
"topic": "Kinh tế",
"example": "The job market is very competitive."
},
{
"word": "considerable",
"pos": "adj",
"vi": "đáng kể",
"level": "B2",
"topic": "Mô tả",
"example": "The project needs a considerable amount of money."
},
{
"word": "controversial",
"pos": "adj",
"vi": "gây tranh cãi",
"level": "B2",
"topic": "Xã hội",
"example": "The new law is very controversial."
},
{
"word": "crucial",
"pos": "adj",
"vi": "cực kỳ quan trọng",
"level": "B2",
"topic": "Mô tả",
"example": "Sleep is crucial for good health."
},
{
"word": "enthusiastic",
"pos": "adj",
"vi": "nhiệt tình",
"level": "B2",
"topic": "Cảm xúc",
"example": "The students were enthusiastic about the trip."
},
{
"word": "frustrated",
"pos": "adj",
"vi": "bực bội",
"level": "B2",
"topic": "Cảm xúc",
"example": "I feel frustrated when my computer is slow."
},
{
"word": "inevitable",
"pos": "adj",
"vi": "không thể tránh khỏi",
"level": "B2",
"topic": "Tư duy",
"example": "Change is inevitable."
},
{
"word": "obvious",
"pos": "adj",
"vi": "hiển nhiên",
"level": "B2",
"topic": "Tư duy",
"example": "The answer is obvious."
},
{
"word": "reliable",
"pos": "adj",
"vi": "đáng tin cậy",
"level": "B2",
"topic": "Mô tả",
"example": "This car is cheap and reliable."
},
{
"word": "significant",
"pos": "adj",
"vi": "đáng kể, quan trọng",
"level": "B2",
"topic": "Mô tả",
"example": "There was a significant increase in sales."
},
{
"word": "sufficient",
"pos": "adj",
"vi": "đủ",
"level": "B2",
"topic": "Mô tả",
"example": "We don't have sufficient time to finish."
},
{
"word": "temporary",
"pos": "adj",
"vi": "tạm thời",
"level": "B2",
"topic": "Thời gian",
"example": "She found a temporary job for the summer."
},
{
"word": "vulnerable",
"pos": "adj",
"vi": "dễ bị tổn thương",
"level": "B2",
"topic": "Mô tả",
"example": "Old people are vulnerable to the flu."
},
{
"word": "reluctant",
"pos": "adj",
"vi": "miễn cưỡng",
"level": "B2",
"topic": "Cảm xúc",
"example": "He was reluctant to lend me his car."
},
{
"word": "sensitive",
"pos": "adj",
"vi": "nhạy cảm",
"level": "B2",
"topic": "Cảm xúc",
"example": "She is sensitive to criticism."
},
{
"word": "sustainable",
"pos": "adj",
"vi": "bền vững",
"level": "B2",
"topic": "Môi trường",
"example": "We need sustainable energy sources."
},
{
"word": "urban",
"pos": "adj",
"vi": "thuộc đô thị",
"level": "B2",
"topic": "Xã hội",
"example": "Urban areas are often crowded."
},
{
"word": "rural",
"pos": "adj",
"vi": "thuộc nông thôn",
"level": "B2",
"topic": "Xã hội",
"example": "Life in rural areas is quiet."
},
{
"word": "nevertheless",
"pos": "adv",
"vi": "tuy nhiên",
"level": "B2",
"topic": "Tư duy",
"example": "It was raining. Nevertheless, we went out."
},
{
"word": "consequently",
"pos": "adv",
"vi": "do đó",
"level": "B2",
"topic": "Tư duy",
"example": "He missed the bus and consequently was late."
},
{
"word": "gradually",
"pos": "adv",
"vi": "dần dần",
"level": "B2",
"topic": "Thời gian",
"example": "The weather gradually got warmer."
},
{
"word": "relatively",
"pos": "adv",
"vi": "tương đối",
"level": "B2",
"topic": "Mô tả",
"example": "The test was relatively easy."
},
{
"word": "deliberately",
"pos": "adv",
"vi": "cố ý",
"level": "B2",
"topic": "Hành động",
"example": "He deliberately broke the window."
},
{
"word": "approximately",
"pos": "adv",
"vi": "xấp xỉ",
"level": "B2",
"topic": "Mô tả",
"example": "The trip takes approximately two hours."
},
{
"word": "advocate",
"pos": "v",
"vi": "ủng hộ, bênh vực",
"level": "C1",
"topic": "Xã hội",
"example": "Many doctors advocate a plant-based diet."
},
{
"word": "alleviate",
"pos": "v",
"vi": "làm dịu bớt",
"level": "C1",
"topic": "Sức khỏe",
"example": "This medicine will alleviate the pain."
},
{
"word": "articulate",
"pos": "v",
"vi": "diễn đạt rõ ràng",
"level": "C1",
"topic": "Tư duy",
"example": "She can articulate her ideas very well."
},
{
"word": "compile",
"pos": "v",
"vi": "biên soạn, tổng hợp",
"level": "C1",
"topic": "Công việc",
"example": "We need to compile a list of all members."
},
{
"word": "comply",
"pos": "v",
"vi": "tuân thủ",
"level": "C1",
"topic": "Xã hội",
"example": "All companies must comply with the new rules."
},
{
"word": "constitute",
"pos": "v",
"vi": "cấu thành",
"level": "C1",
"topic": "Tư duy",
"example": "Women constitute half of the workforce."
},
{
"word": "deteriorate",
"pos": "v",
"vi": "xấu đi",
"level": "C1",
"topic": "Sức khỏe",
"example": "His health began to deteriorate last year."
},
{
"word": "diminish",
"pos": "v",
"vi": "giảm dần",
"level": "C1",
"topic": "Mô tả",
"example": "The pain will diminish over time."
},
{
"word": "discern",
"pos": "v",
"vi": "nhận thấy, phân biệt",
"level": "C1",
"topic": "Tư duy",
"example": "It was hard to discern the truth."
},
{
"word": "endorse",
"pos": "v",
"vi": "tán thành",
"level": "C1",
"topic": "Xã hội",
"example": "The famous actor agreed to endorse the product."
},
{
"word": "enhance",
"pos": "v",
"vi": "nâng cao",
"level": "C1",
"topic": "Công nghệ",
"example": "Good lighting can enhance your photos."
},
{
"word": "exacerbate",
"pos": "v",
"vi": "làm trầm trọng thêm",
"level": "C1",
"topic": "Sức khỏe",
"example": "Stress can exacerbate the illness."
},
{
"word": "facilitate",
"pos": "v",
"vi": "tạo điều kiện",
"level": "C1",
"topic": "Công việc",
"example": "The new software will facilitate communication."
},
{
"word": "foster",
"pos": "v",
"vi": "nuôi dưỡng, thúc đẩy",
"level": "C1",
"topic": "Xã hội",
"example": "Schools should foster creativity."
},
{
"word": "hinder",
"pos": "v",
"vi": "cản trở",
"level": "C1",
"topic": "Hành động",
"example": "Bad weather may hinder the rescue."
},
{
"word": "implement",
"pos": "v",
"vi": "thực hiện",
"level": "C1",
"topic": "Công việc",
"example": "The government will implement the plan next year."
},
{
"word": "infer",
"pos": "v",
"vi": "suy ra",
"level": "C1",
"topic": "Tư duy",
"example": "What can we infer from this result?"
},
{
"word": "mitigate",
"pos": "v",
"vi": "giảm nhẹ",
"level": "C1",
"topic": "Môi trường",
"example": "Trees help mitigate the effects of heat."
},
{
"word": "undermine",
"pos": "v",
"vi": "làm suy yếu",
"level": "C1",
"topic": "Xã hội",
"example": "Rumours can undermine trust."
},
{
"word": "scrutinize",
"pos": "v",
"vi": "xem xét kỹ lưỡng",
"level": "C1",
"topic": "Tư duy",
"example": "The committee will scrutinize every document."
},
{
"word": "substantiate",
"pos": "v",
"vi": "chứng minh",
"level": "C1",
"topic": "Khoa học",
"example": "Can you substantiate your claim?"
},
{
"word": "reconcile",
"pos": "v",
"vi": "hòa giải",
"level": "C1",
"topic": "Xã hội",
"example": "The two friends tried to reconcile after the fight."
},
{
"word": "speculate",
"pos": "v",
"vi": "suy đoán",
"level": "C1",
"topic": "Tư duy",
"example": "It is too early to speculate about the cause."
},
{
"word": "allocate",
"pos": "v",
"vi": "phân bổ",
"level": "C1",
"topic": "Kinh tế",
"example": "The city will allocate more money to schools."
},
{
"word": "accumulate",
"pos": "v",
"vi": "tích lũy",
"level": "C1",
"topic": "Kinh tế",
"example": "Dust can accumulate quickly in an empty house."
},
{
"word": "ambiguity",
"pos": "n",
"vi": "sự mơ hồ",
"level": "C1",
"topic": "Tư duy",
"example": "The ambiguity of the contract caused problems."
},
{
"word": "anomaly",
"pos": "n",
"vi": "sự bất thường",
"level": "C1",
"topic": "Khoa học",
"example": "Scientists found an anomaly in the data."
},
{
"word": "autonomy",
"pos": "n",
"vi": "quyền tự chủ",
"level": "C1",
"topic": "Xã hội",
"example": "Teenagers want more autonomy."
},
{
"word": "catalyst",
"pos": "n",
"vi": "chất xúc tác, tác nhân",
"level": "C1",
"topic": "Khoa học",
"example": "The crisis was a catalyst for change."
},
{
"word": "coherence",
"pos": "n",
"vi": "sự mạch lạc",
"level": "C1",
"topic": "Giáo dục",
"example": "Your essay lacks coherence."
},
{
"word": "compliance",
"pos": "n",
"vi": "sự tuân thủ",
"level": "C1",
"topic": "Công việc",
"example": "The company is in full compliance with the law."
},
{
"word": "consensus",
"pos": "n",
"vi": "sự đồng thuận",
"level": "C1",
"topic": "Xã hội",
"example": "The team reached a consensus after hours of talks."
},
{
"word": "discrepancy",
"pos": "n",
"vi": "sự chênh lệch",
"level": "C1",
"topic": "Kinh tế",
"example": "There is a discrepancy between the two reports."
},
{
"word": "dilemma",
"pos": "n",
"vi": "tình thế khó xử",
"level": "C1",
"topic": "Tư duy",
"example": "She faced a dilemma about which job to take."
},
{
"word": "empathy",
"pos": "n",
"vi": "sự đồng cảm",
"level": "C1",
"topic": "Cảm xúc",
"example": "Good nurses show empathy to patients."
},
{
"word": "hypothesis",
"pos": "n",
"vi": "giả thuyết",
"level": "C1",
"topic": "Khoa học",
"example": "The experiment supports the hypothesis."
},
{
"word": "incentive",
"pos": "n",
"vi": "động lực, ưu đãi",
"level": "C1",
"topic": "Kinh tế",
"example": "The bonus is an incentive to work harder."
},
{
"word": "integrity",
"pos": "n",
"vi": "sự chính trực",
"level": "C1",
"topic": "Xã hội",
"example": "She is a woman of great integrity."
},
{
"word": "legislation",
"pos": "n",
"vi": "luật pháp",
"level": "C1",
"topic": "Xã hội",
"example": "New legislation protects workers' rights."
},
{
"word": "paradigm",
"pos": "n",
"vi": "mô hình, hệ tư tưởng",
"level": "C1",
"topic": "Tư duy",
"example": "The internet created a new paradigm for business."
},
{
"word": "perception",
"pos": "n",
"vi": "nhận thức, cách nhìn",
"level": "C1",
"topic": "Tư duy",
"example": "Social media shapes our perception of beauty."
},
{
"word": "phenomenon",
"pos": "n",
"vi": "hiện tượng",
"level": "C1",
"topic": "Khoa học",
"example": "The northern lights are a natural phenomenon."
},
{
"word": "precedent",
"pos": "n",
"vi": "tiền lệ",
"level": "C1",
"topic": "Xã hội",
"example": "This decision sets a dangerous precedent."
},
{
"word": "resilience",
"pos": "n",
"vi": "khả năng phục hồi",
"level": "C1",
"topic": "Cảm xúc",
"example": "The community showed great resilience after the flood."
},
{
"word": "scrutiny",
"pos": "n",
"vi": "sự giám sát kỹ",
"level": "C1",
"topic": "Xã hội",
"example": "The plan is under close scrutiny."
},
{
"word": "transparency",
"pos": "n",
"vi": "sự minh bạch",
"level": "C1",
"topic": "Kinh tế",
"example": "Investors demand transparency."
},
{
"word": "volatility",
"pos": "n",
"vi": "sự biến động",
"level": "C1",
"topic": "Kinh tế",
"example": "The market's volatility worries investors."
},
{
"word": "infrastructure",
"pos": "n",
"vi": "cơ sở hạ tầng",
"level": "C1",
"topic": "Kinh tế",
"example": "The country needs better infrastructure."
},
{
"word": "biodiversity",
"pos": "n",
"vi": "đa dạng sinh học",
"level": "C1",
"topic": "Môi trường",
"example": "Rainforests are rich in biodiversity."
},
{
"word": "bias",
"pos": "n",
"vi": "thiên kiến",
"level": "C1",
"topic": "Tư duy",
"example": "The report shows a clear bias."
},
{
"word": "abundant",
"pos": "adj",
"vi": "dồi dào",
"level": "C1",
"topic": "Mô tả",
"example": "Fish are abundant in this river."
},
{
"word": "arbitrary",
"pos": "adj",
"vi": "tùy tiện",
"level": "C1",
"topic": "Mô tả",
"example": "The decision seemed completely arbitrary."
},
{
"word": "coherent",
"pos": "adj",
"vi": "mạch lạc",
"level": "C1",
"topic": "Giáo dục",
"example": "He gave a clear and coherent answer."
},
{
"word": "comprehensive",
"pos": "adj",
"vi": "toàn diện",
"level": "C1",
"topic": "Mô tả",
"example": "The book is a comprehensive guide to Vietnam."
},
{
"word": "contemporary",
"pos": "adj",
"vi": "đương đại",
"level": "C1",
"topic": "Nghệ thuật",
"example": "She loves contemporary art."
},
{
"word": "detrimental",
"pos": "adj",
"vi": "có hại",
"level": "C1",
"topic": "Sức khỏe",
"example": "Smoking is detrimental to your health."
},
{
"word": "elaborate",
"pos": "adj",
"vi": "công phu",
"level": "C1",
"topic": "Mô tả",
"example": "They prepared an elaborate dinner."
},
{
"word": "explicit",
"pos": "adj",
"vi": "rõ ràng, tường minh",
"level": "C1",
"topic": "Tư duy",
"example": "The instructions were very explicit."
},
{
"word": "feasible",
"pos": "adj",
"vi": "khả thi",
"level": "C1",
"topic": "Tư duy",
"example": "The plan is not financially feasible."
},
{
"word": "imminent",
"pos": "adj",
"vi": "sắp xảy ra",
"level": "C1",
"topic": "Thời gian",
"example": "The storm is imminent."
},
{
"word": "inherent",
"pos": "adj",
"vi": "vốn có",
"level": "C1",
"topic": "Tư duy",
"example": "There are risks inherent in every business."
},
{
"word": "meticulous",
"pos": "adj",
"vi": "tỉ mỉ",
"level": "C1",
"topic": "Mô tả",
"example": "She is meticulous about her work."
},
{
"word": "plausible",
"pos": "adj",
"vi": "hợp lý, đáng tin",
"level": "C1",
"topic": "Tư duy",
"example": "His story sounds plausible."
},
{
"word": "pragmatic",
"pos": "adj",
"vi": "thực dụng",
"level": "C1",
"topic": "Tư duy",
"example": "We need a pragmatic solution."
},
{
"word": "prevalent",
"pos": "adj",
"vi": "phổ biến, thịnh hành",
"level": "C1",
"topic": "Xã hội",
"example": "The disease is prevalent in hot countries."
},
{
"word": "profound",
"pos": "adj",
"vi": "sâu sắc",
"level": "C1",
"topic": "Cảm xúc",
"example": "The book had a profound effect on me."
},
{
"word": "redundant",
"pos": "adj",
"vi": "thừa, dư",
"level": "C1",
"topic": "Mô tả",
"example": "Remove any redundant words from your essay."
},
{
"word": "robust",
"pos": "adj",
"vi": "vững chắc",
"level": "C1",
"topic": "Mô tả",
"example": "We need a robust security system."
},
{
"word": "spontaneous",
"pos": "adj",
"vi": "tự phát",
"level": "C1",
"topic": "Cảm xúc",
"example": "The crowd burst into spontaneous applause."
},
{
"word": "tedious",
"pos": "adj",
"vi": "tẻ nhạt",
"level": "C1",
"topic": "Cảm xúc",
"example": "Filling in forms is tedious work."
},
{
"word": "ubiquitous",
"pos": "adj",
"vi": "có mặt khắp nơi",
"level": "C1",
"topic": "Công nghệ",
"example": "Smartphones are ubiquitous these days."
},
{
"word": "versatile",
"pos": "adj",
"vi": "đa năng",
"level": "C1",
"topic": "Mô tả",
"example": "She is a versatile actress."
},
{
"word": "obsolete",
"pos": "adj",
"vi": "lỗi thời",
"level": "C1",
"topic": "Công nghệ",
"example": "This software is now obsolete."
},
{
"word": "candid",
"pos": "adj",
"vi": "thẳng thắn",
"level": "C1",
"topic": "Xã hội",
"example": "Thank you for your candid opinion."
},
{
"word": "diligent",
"pos": "adj",
"vi": "siêng năng",
"level": "C1",
"topic": "Giáo dục",
"example": "He is a diligent student."
},
{
"word": "inevitably",
"pos": "adv",
"vi": "tất yếu",
"level": "C1",
"topic": "Tư duy",
"example": "Prices will inevitably rise."
},
{
"word": "predominantly",
"pos": "adv",
"vi": "chủ yếu",
"level": "C1",
"topic": "Mô tả",
"example": "The audience was predominantly young."
},
{
"word": "subsequently",
"pos": "adv",
"vi": "sau đó",
"level": "C1",
"topic": "Thời gian",
"example": "He was arrested and subsequently released."
},
{
"word": "notably",
"pos": "adv",
"vi": "đáng chú ý là",
"level": "C1",
"topic": "Tư duy",
"example": "Several countries, notably Japan, agreed."
},
{
"word": "arguably",
"pos": "adv",
"vi": "có lẽ (có thể cho rằng)",
"level": "C1",
"topic": "Tư duy",
"example": "He is arguably the best player in the world."
}
]
