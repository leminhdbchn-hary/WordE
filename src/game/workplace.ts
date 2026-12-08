import type { Level } from './types'

// Original bilingual workplace dialogues for Word Duel. Each group contrasts four different intentions.
export const workplace: Record<Level, { topic: string; lines: [string, string, string][] }[]> = {
  A1: [
    { topic: "Ngày đầu đi làm", lines: [
      ["Bạn gặp Linh lần đầu. Bạn giới thiệu tên mình thế nào?", "Hi, I'm Mai. Nice to meet you.", "Chào bạn, mình là Mai. Rất vui được gặp bạn."],
      ["Bạn muốn biết tên đồng nghiệp mới.", "What's your name?", "Bạn tên là gì?"],
      ["Khách hỏi “What team are you on?” Bạn làm ở phòng kinh doanh.", "I work in sales.", "Tôi làm ở phòng kinh doanh."],
      ["Bạn giới thiệu An với khách. An là quản lý của bạn.", "This is An, my manager.", "Đây là An, quản lý của tôi."],
    ] },
    { topic: "Trong văn phòng", lines: [
      ["Bạn cần tìm phòng họp.", "Where's the meeting room?", "Phòng họp ở đâu?"],
      ["Đồng nghiệp đang tìm máy in. Nó ở cạnh cửa.", "The printer is next to the door.", "Máy in ở cạnh cửa."],
      ["Bạn muốn hỏi chiếc ghế này còn trống không.", "Is this seat free?", "Chỗ này còn trống không?"],
      ["Khách đến quầy lễ tân. Bạn mời họ ngồi.", "Please take a seat.", "Mời anh chị ngồi."],
    ] },
    { topic: "Giờ làm việc", lines: [
      ["Bạn muốn biết cuộc họp bắt đầu lúc mấy giờ.", "What time is the meeting?", "Cuộc họp lúc mấy giờ?"],
      ["Đồng nghiệp hỏi “When do you have lunch?” Bạn ăn lúc mười hai giờ.", "I have lunch at twelve.", "Tôi ăn trưa lúc mười hai giờ."],
      ["Bạn báo mình bắt đầu làm việc lúc chín giờ.", "I start work at nine.", "Tôi bắt đầu làm việc lúc chín giờ."],
      ["Bạn chào đồng nghiệp trước khi về tối thứ Sáu.", "Have a nice weekend!", "Chúc bạn cuối tuần vui vẻ!"],
    ] },
    { topic: "Nhờ giúp đỡ", lines: [
      ["Bạn muốn mượn một chiếc bút.", "Can I borrow a pen?", "Tôi mượn một chiếc bút được không?"],
      ["Bạn nghe chưa rõ tên khách và muốn họ nhắc lại.", "Can you say that again, please?", "Anh chị nói lại được không ạ?"],
      ["Đồng nghiệp nói “Here’s your box.” Bạn cảm ơn họ đã mang hộ.", "Thanks for your help.", "Cảm ơn bạn đã giúp."],
      ["Đồng nghiệp cảm ơn bạn. Bạn đáp lại thế nào?", "You're welcome.", "Không có gì."],
    ] },
    { topic: "Đón khách", lines: [
      ["Bạn muốn mời khách uống nước.", "Would you like some water?", "Anh chị có muốn uống nước không?"],
      ["Bạn muốn hỏi khách đến gặp ai.", "Who are you here to see?", "Anh chị đến gặp ai?"],
      ["Bạn nhờ khách chờ ở đây.", "Please wait here.", "Anh chị vui lòng đợi ở đây."],
      ["Bạn dẫn khách tới bàn của Mai.", "Mai's desk is this way.", "Bàn của Mai ở lối này."],
    ] },
  ],
  A2: [
    { topic: "Xếp lịch", lines: [
      ["“When can we meet?” Bạn rảnh vào sáng thứ Ba.", "I'm free on Tuesday morning.", "Tôi rảnh vào sáng thứ Ba."],
      ["Bạn muốn dời cuộc họp sang thứ Năm.", "Can we move the meeting to Thursday?", "Ta dời cuộc họp sang thứ Năm được không?"],
      ["Bạn muốn biết buổi họp kéo dài bao lâu.", "How long is the meeting?", "Cuộc họp kéo dài bao lâu?"],
      ["Bạn báo mình sẽ đến muộn mười phút.", "I'll be ten minutes late.", "Tôi sẽ đến muộn mười phút."],
    ] },
    { topic: "Email và tài liệu", lines: [
      ["Bạn gửi hóa đơn kèm email và muốn báo cho người nhận.", "I've attached the invoice.", "Tôi đã đính kèm hóa đơn."],
      ["Bạn muốn xin địa chỉ email của khách.", "Could I have your email address?", "Cho tôi xin địa chỉ email của anh chị được không?"],
      ["Bạn nhờ đồng nghiệp gửi lại một tệp.", "Could you send the file again?", "Bạn gửi lại tệp được không?"],
      ["Đồng nghiệp hỏi “Did my email come through?” Bạn đã nhận được.", "I got your email, thank you.", "Tôi đã nhận được email của bạn, cảm ơn bạn."],
    ] },
    { topic: "Họp trực tuyến", lines: [
      ["Bạn muốn kiểm tra xem mọi người có nghe thấy mình không.", "Can everyone hear me?", "Mọi người nghe thấy tôi không?"],
      ["Bạn nhắc đồng nghiệp bật micro.", "Please turn on your microphone.", "Bạn vui lòng bật micro."],
      ["Bạn muốn cho cả nhóm xem màn hình của mình.", "Let me share my screen.", "Để tôi chia sẻ màn hình."],
      ["Bạn chưa có đường dẫn vào cuộc họp.", "Could you send me the meeting link?", "Bạn gửi cho tôi đường dẫn vào cuộc họp được không?"],
    ] },
    { topic: "Giao việc", lines: [
      ["Bạn nhận việc và hứa hoàn thành trước thứ Sáu.", "I'll finish it by Friday.", "Tôi sẽ hoàn thành chậm nhất vào thứ Sáu."],
      ["Bạn cần biết ai phụ trách đơn hàng.", "Who's in charge of the order?", "Ai phụ trách đơn hàng?"],
      ["Bạn muốn xin thêm một ngày để hoàn thành.", "Can I have one more day?", "Cho tôi thêm một ngày được không?"],
      ["“Is the report still in progress?” Bạn đã làm xong báo cáo.", "The report is ready.", "Bản báo cáo đã sẵn sàng."],
    ] },
    { topic: "Điện thoại", lines: [
      ["Người khách cần gặp đang bận. Bạn đề nghị ghi lời nhắn.", "Can I take a message?", "Tôi ghi lại lời nhắn được không?"],
      ["Bạn muốn người gọi đánh vần họ của họ.", "Could you spell your last name?", "Anh chị đánh vần họ của mình được không?"],
      ["Bạn hứa gọi lại sau bữa trưa.", "I'll call you back after lunch.", "Tôi sẽ gọi lại cho anh chị sau bữa trưa."],
      ["Bạn xin nối máy tới bộ phận hỗ trợ.", "Could you put me through to support?", "Anh chị nối máy cho tôi tới bộ phận hỗ trợ được không?"],
    ] },
  ],
  B1: [
    { topic: "Tiến độ dự án", lines: [
      ["Bạn cần cập nhật cho nhóm rằng thiết kế đã xong nhưng chưa kiểm thử.", "The design is ready, but testing hasn't started.", "Thiết kế đã xong nhưng việc kiểm thử chưa bắt đầu."],
      ["Bạn cần đồng nghiệp ước tính ngày giao bản nháp.", "When do you expect to have a draft ready?", "Bạn dự kiến khi nào có bản nháp?"],
      ["Bạn báo nguyên nhân chậm là thiếu số liệu.", "We're waiting for the figures before we can continue.", "Chúng tôi đang chờ số liệu để tiếp tục."],
      ["Bạn hứa báo tin ngay khi có phê duyệt.", "I'll let you know as soon as we get approval.", "Tôi sẽ báo cho bạn ngay khi có phê duyệt."],
    ] },
    { topic: "Tham gia họp", lines: [
      ["Sếp nói “This is urgent.” Bạn muốn biết có cần xong trong hôm nay không.", "When you say urgent, do you mean today?", "Ý bạn nói gấp là trong hôm nay phải không?"],
      ["Bạn muốn mời một đồng nghiệp chưa phát biểu góp ý.", "Minh, what's your view on this?", "Minh, bạn nghĩ sao về việc này?"],
      ["Cuộc họp sắp hết giờ. Bạn muốn tóm tắt các quyết định.", "Let me sum up what we've agreed on.", "Để tôi tóm tắt những điều chúng ta đã thống nhất."],
      ["Bạn cần quay lại một ý đã nói trước đó.", "Could we go back to your first point?", "Ta quay lại ý đầu tiên của bạn được không?"],
    ] },
    { topic: "Chăm sóc khách hàng", lines: [
      ["Khách nói “This isn’t what I ordered.” Bạn đề nghị đổi hàng miễn phí.", "We can send you the correct item at no extra cost.", "Chúng tôi có thể gửi đúng sản phẩm mà anh chị không tốn thêm phí."],
      ["Bạn cần mã đơn hàng để kiểm tra.", "Could you give me your order number?", "Anh chị cho tôi xin mã đơn hàng được không?"],
      ["Bạn xin lỗi vì khách đã phải chờ.", "I'm sorry we kept you waiting.", "Xin lỗi vì chúng tôi đã để anh chị phải chờ."],
      ["Bạn muốn biết sự cố bắt đầu từ khi nào.", "When did you first notice the problem?", "Anh chị nhận thấy vấn đề lần đầu khi nào?"],
    ] },
    { topic: "Bàn giao", lines: [
      ["Bạn nghỉ phép và đề nghị Lan xử lý các yêu cầu mới.", "Lan, could you handle new requests while I'm away?", "Lan, bạn xử lý các yêu cầu mới khi tôi nghỉ được không?"],
      ["Bạn chỉ chỗ lưu phiên bản mới nhất.", "The latest version is in our shared folder.", "Phiên bản mới nhất nằm trong thư mục chung."],
      ["Bạn muốn biết việc nào cần làm trước.", "Which task should I deal with first?", "Tôi nên xử lý việc nào trước?"],
      ["Bạn dặn người nhận bàn giao gọi nếu có việc gấp.", "Call me if anything urgent comes up.", "Hãy gọi cho tôi nếu có việc gấp."],
    ] },
    { topic: "Phản hồi bản nháp", lines: [
      ["Bạn khen phần mở đầu của báo cáo dễ hiểu.", "The introduction is clear and easy to follow.", "Phần mở đầu rõ ràng và dễ theo dõi."],
      ["Bạn đề nghị thêm một ví dụ vào phần kết.", "Could you add an example to the last section?", "Bạn thêm một ví dụ vào phần cuối được không?"],
      ["Bạn muốn biết nên gửi nhận xét trước khi nào.", "When do you need my comments by?", "Bạn cần nhận xét của tôi chậm nhất khi nào?"],
      ["Bạn báo đã sửa theo góp ý của đồng nghiệp.", "I've updated the draft based on your feedback.", "Tôi đã chỉnh bản nháp theo góp ý của bạn."],
    ] },
  ],
  B2: [
    { topic: "Thương lượng thời hạn", lines: [
      ["Khách muốn giao thứ Sáu. Bạn có thể giao phần cốt lõi trước, phần còn lại thứ Hai.", "We can deliver the essentials by Friday and the rest on Monday.", "Chúng tôi có thể giao phần thiết yếu trước cuối thứ Sáu và phần còn lại vào thứ Hai."],
      ["Bạn cần biết vì sao ngày bàn giao cố định.", "What makes that delivery date non-negotiable?", "Điều gì khiến ngày bàn giao đó không thể thay đổi?"],
      ["“Can we skip a round of testing?” Bạn muốn nêu rủi ro về chất lượng.", "Cutting testing time could leave defects undetected.", "Rút ngắn thời gian kiểm thử có thể khiến lỗi không được phát hiện."],
      ["Bạn chấp nhận gia hạn với điều kiện được cập nhật hằng ngày.", "We can extend the deadline provided we get daily updates.", "Chúng tôi có thể gia hạn với điều kiện nhận được cập nhật hằng ngày."],
    ] },
    { topic: "Xử lý bất đồng", lines: [
      ["Bạn đồng ý với mục tiêu nhưng phản đối cách triển khai.", "I support the goal, but I have reservations about the approach.", "Tôi ủng hộ mục tiêu nhưng còn băn khoăn về cách làm."],
      ["Bạn đề nghị hai nhóm thử cả hai phương án trên quy mô nhỏ.", "Could we pilot both options before choosing one?", "Ta thử nghiệm nhỏ cả hai phương án rồi mới chọn được không?"],
      ["“Sales should double next quarter.” Bạn muốn biết dự báo dựa trên cơ sở nào.", "What assumptions is that forecast based on?", "Dự báo đó dựa trên những giả định nào?"],
      ["Tranh luận đang đi xa chủ đề. Bạn muốn trở lại quyết định hôm nay.", "Let's return to the decision we need to make today.", "Ta quay lại quyết định cần đưa ra hôm nay nhé."],
    ] },
    { topic: "Trao đổi với khách hàng", lines: [
      ["Khách yêu cầu tính năng mới. Bạn cần đánh giá tác động trước khi cam kết.", "Let us assess the impact before we commit to the change.", "Hãy để chúng tôi đánh giá tác động trước khi cam kết thay đổi."],
      ["Bạn muốn xác nhận tiêu chí nghiệm thu bằng văn bản.", "Could we confirm the acceptance criteria in writing?", "Ta xác nhận các tiêu chí nghiệm thu bằng văn bản được không?"],
      ["Bạn muốn tìm hiểu bước nào gây bất tiện nhất cho khách.", "Which step causes your team the most difficulty?", "Bước nào gây khó khăn nhất cho đội của anh chị?"],
      ["Bạn đưa ra giải pháp tạm trong lúc sửa lỗi.", "As a workaround, you can export the report manually.", "Trong lúc chờ sửa lỗi, anh chị có thể xuất báo cáo thủ công."],
    ] },
    { topic: "Đánh giá công việc", lines: [
      ["Bạn góp ý cụ thể rằng bàn giao thiếu người phụ trách.", "The handover lists the tasks but doesn't say who owns them.", "Bản bàn giao liệt kê các việc nhưng chưa ghi ai phụ trách."],
      ["Bạn muốn đồng nghiệp tự đánh giá điều đã làm tốt.", "Which part of the project do you think went particularly well?", "Bạn thấy phần nào của dự án diễn ra đặc biệt tốt?"],
      ["Bạn đề xuất theo dõi kết quả sau hai tuần.", "Shall we check back in two weeks to see what's changed?", "Ta xem lại sau hai tuần để biết có gì thay đổi nhé?"],
      ["Bạn xin một ví dụ cụ thể cho nhận xét vừa nhận.", "Could you point to a specific instance so I can improve?", "Bạn nêu một trường hợp cụ thể để tôi cải thiện được không?"],
    ] },
    { topic: "Điều phối nguồn lực", lines: [
      ["Nhóm chỉ đủ người cho một trong hai dự án. Bạn xin quyết định ưu tiên.", "Given our capacity, which project should take priority?", "Với năng lực hiện có, dự án nào nên được ưu tiên?"],
      ["Bạn muốn chuyển một phần khối lượng công việc sang nhóm khác.", "Could the support team take on some of the backlog?", "Nhóm hỗ trợ có thể đảm nhận một phần việc tồn đọng không?"],
      ["Bạn báo việc tuyển thêm người cần được duyệt ngân sách.", "Adding another role would require budget approval.", "Bổ sung một vị trí cần được duyệt ngân sách."],
      ["Bạn đề xuất chia ca để duy trì dịch vụ.", "Staggering our shifts would allow us to maintain coverage.", "Bố trí các ca lệch nhau giúp chúng ta luôn có người trực."],
    ] },
  ],
  C1: [
    { topic: "Đàm phán hợp đồng", lines: [
      ["Đối tác muốn giảm giá. Bạn đề xuất đổi chiết khấu lấy cam kết sản lượng.", "We could revisit pricing in return for a firm volume commitment.", "Chúng tôi có thể xem lại giá nếu có cam kết chắc chắn về sản lượng."],
      ["Bạn muốn tách thỏa thuận nguyên tắc khỏi phê duyệt chính thức.", "We're aligned in principle, subject to formal sign-off.", "Về nguyên tắc hai bên đã thống nhất, còn chờ phê duyệt chính thức."],
      ["Bạn muốn làm rõ cách xử lý chi phí nếu phạm vi thay đổi.", "How would additional costs be allocated if the scope changed?", "Nếu phạm vi thay đổi thì chi phí phát sinh sẽ được phân bổ thế nào?"],
      ["“Can we remove this clause today?” Bạn muốn giữ điều khoản trong khi chờ tư vấn.", "Pending further advice, we'd prefer to retain the existing clause.", "Trong khi chờ tư vấn thêm, chúng tôi muốn giữ điều khoản hiện tại."],
    ] },
    { topic: "Báo cáo điều hành", lines: [
      ["“So the campaign caused the increase?” Bạn chỉ có bằng chứng về tương quan.", "The figures suggest a link, but they don't establish causation.", "Số liệu gợi ý một mối liên hệ nhưng chưa chứng minh quan hệ nhân quả."],
      ["Bạn đề nghị lãnh đạo quyết định mức rủi ro có thể chấp nhận.", "We need direction on the level of risk we're prepared to tolerate.", "Chúng tôi cần định hướng về mức rủi ro có thể chấp nhận."],
      ["Bạn muốn trình bày hệ quả nếu ban lãnh đạo hoãn quyết định.", "Deferring the decision would narrow our options next quarter.", "Hoãn quyết định sẽ thu hẹp lựa chọn của chúng ta trong quý tới."],
      ["Bạn nhấn mạnh rằng ước tính dựa trên giả định nhu cầu ổn định.", "Our estimate is contingent on demand remaining stable.", "Ước tính của chúng tôi phụ thuộc vào việc nhu cầu duy trì ổn định."],
    ] },
    { topic: "Trung gian giải quyết bất đồng", lines: [
      ["Hai nhóm tranh cãi về giải pháp. Bạn muốn tìm lợi ích chung trước.", "Before discussing solutions, could we identify our shared interests?", "Trước khi bàn giải pháp, ta xác định các lợi ích chung được không?"],
      ["Bạn muốn ghi nhận mối lo mà chưa đồng ý với kết luận.", "I recognise the concern, though I draw a different conclusion.", "Tôi ghi nhận mối lo đó, dù tôi đi đến kết luận khác."],
      ["Bạn muốn làm rõ ai có quyền quyết định khi hai bên bế tắc.", "Who has the mandate to resolve this if we reach an impasse?", "Nếu hai bên bế tắc thì ai có thẩm quyền giải quyết?"],
      ["Bạn muốn ghi nhận ý kiến thiểu số trong biên bản.", "Could the minutes reflect the dissenting view as well?", "Biên bản có thể ghi nhận cả ý kiến không đồng tình không?"],
    ] },
    { topic: "Quản trị thay đổi", lines: [
      ["Bạn muốn mời nhân viên nêu các hệ quả chưa lường tới của chính sách.", "What unintended consequences might this policy have for your teams?", "Chính sách này có thể gây ra hệ quả ngoài dự kiến nào cho các nhóm?"],
      ["Bạn muốn thử chính sách tại một đơn vị trước khi nhân rộng.", "A limited rollout would let us test the assumptions before scaling up.", "Triển khai giới hạn giúp ta kiểm nghiệm các giả định trước khi nhân rộng."],
      ["Bạn muốn bảo đảm nhóm chịu ảnh hưởng có tiếng nói trong quyết định.", "Those most affected should have a say in how the change is implemented.", "Những người chịu ảnh hưởng nhiều nhất nên được góp ý về cách thực hiện thay đổi."],
      ["Bạn cam kết xem lại quyết định nếu có bằng chứng mới.", "We're prepared to revisit the decision should new evidence emerge.", "Chúng tôi sẵn sàng xem lại quyết định nếu xuất hiện bằng chứng mới."],
    ] },
    { topic: "Xử lý sự cố", lines: [
      ["Ban điều hành hỏi nguyên nhân. Bạn muốn tách sự thật đã xác minh khỏi suy đoán.", "Let's distinguish what we've verified from what remains speculative.", "Hãy phân biệt những gì đã xác minh với những gì còn là suy đoán."],
      ["Bạn muốn nhận trách nhiệm về việc thông báo chậm.", "I take responsibility for the delay in escalating the issue.", "Tôi chịu trách nhiệm về việc chậm báo cáo sự việc lên cấp có thẩm quyền."],
      ["Bạn hẹn cung cấp bản cập nhật dù điều tra chưa kết thúc.", "We'll issue an interim update even if the investigation is still ongoing.", "Chúng tôi sẽ cập nhật sơ bộ ngay cả khi việc điều tra chưa kết thúc."],
      ["Bạn muốn cuộc họp tập trung phòng ngừa thay vì tìm người có lỗi.", "Our priority is preventing a recurrence rather than assigning blame.", "Ưu tiên của chúng ta là ngăn sự việc tái diễn thay vì quy trách nhiệm cá nhân."],
    ] },
  ],
}
