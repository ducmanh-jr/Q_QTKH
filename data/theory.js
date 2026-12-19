// Lý thuyết trọng tâm & Mini-quiz 4 Chương — Khoa học quản lý quản trị (HUCE)
window.HUCE_THEORY = [
  {
    id: "c1-overview",
    chapter: "C1",
    title: "1.1 Tổ chức, Quản lý & Hiệu quả",
    summary: "Những khái niệm nền tảng và ranh giới hay nhầm nhất ở phần mở đầu Chương 1.",
    html: `
      <p><strong>Tổ chức (PB-311):</strong> Một tập hợp nhiều người cùng làm việc vì mục đích chung trong một hình thái cơ cấu ổn định (gồm 5 đặc điểm: mục đích rõ ràng, hệ thống nhiều người, thu hút/phân bổ nguồn lực, hệ thống mở, cần được quản lý).</p>
      <p style="margin-top:8px;"><strong>4 yếu tố cơ bản của quản lý (PB-313):</strong> <code>Chủ thể quản lý ⇄ Đối tượng quản lý → Mục tiêu chung</code>.</p>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Khái niệm</th><th>Bản chất (Làm đúng...)</th><th>Ví dụ nhận diện</th></tr></thead>
        <tbody>
          <tr><td><strong>Hiệu suất (Efficiency)</strong></td><td>Làm đúng cách — <em>giảm hao phí nguồn lực</em></td><td>Mua máy photo tiết kiệm thời gian; sơn rất đẹp</td></tr>
          <tr><td><strong>Hiệu quả (Effectiveness)</strong></td><td>Làm đúng việc — <em>đạt được mục tiêu đã đề ra</em></td><td>Hoàn thành dự án (dù chậm); đúng yêu cầu KH</td></tr>
          <tr><td><strong>Tính khoa học (PB-314)</strong></td><td>Có hệ thống lý luận riêng, vận dụng quy luật khách quan, khai thác đa ngành</td><td>Không chọn "Tất cả các ý"</td></tr>
          <tr><td><strong>Tính nghệ thuật (PB-315)</strong></td><td>Linh hoạt, đối tượng là con người đa dạng tâm tư, chớp thời cơ</td><td>Chọn "Tất cả các ý"</td></tr>
        </tbody>
      </table>
      <div class="callout-blue" style="margin-top:10px;"><strong>2 quan điểm tác động:</strong> <em>Toàn năng</em> (nhà quản lý chịu trách nhiệm hoàn toàn) ↔ <em>Tượng trưng/biểu tượng</em> (phần lớn do yếu tố ngoài kiểm soát).</div>
    `,
    quiz: {
      q: "Một công ty sơn lại căn hộ rất đẹp, tiết kiệm vật tư nhưng sơn nhầm sang căn hộ kế bên. Công ty này đạt được gì?",
      opts: ["Hiệu quả và hiệu suất", "Hiệu quả nhưng không hiệu suất", "Hiệu suất nhưng không hiệu quả", "Không hiệu quả và không hiệu suất"],
      ans: 2,
      exp: "Sơn đẹp, tối ưu nguồn lực = có hiệu suất; nhưng sai mục tiêu (nhầm căn hộ) = không hiệu quả."
    }
  },
  {
    id: "c1-manager",
    chapter: "C1",
    title: "1.2 Nhà quản lý, Mintzberg & Katz",
    summary: "Phân biệt 3 cấp bậc quản lý, 10 vai trò Mintzberg và 3 kỹ năng Katz.",
    html: `
      <table class="data-table compact">
        <thead><tr><th>Cấp bậc</th><th>Chức danh tiêu biểu</th><th>Kỹ năng quan trọng nhất</th><th>Chức năng / Vai trò nổi trội</th></tr></thead>
        <tbody>
          <tr><td><strong>Cấp cao</strong></td><td>CEO, Chủ tịch, Phó chủ tịch, COO</td><td><strong>Khái quát / Tư duy</strong></td><td>Hoạch định & Tổ chức; chú ý môi trường bên ngoài</td></tr>
          <tr><td><strong>Cấp trung</strong></td><td>Trưởng bộ phận, quản lý vùng</td><td>Con người (cân bằng)</td><td>Triển khai chương trình từ cấp cao</td></tr>
          <tr><td><strong>Cấp cơ sở</strong></td><td>Trưởng ca, giám sát, trưởng nhóm</td><td><strong>Chuyên môn / Kỹ thuật</strong></td><td>Vai trò <strong>Lãnh đạo</strong> quan trọng nhất</td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px;"><strong>Kỹ năng con người:</strong> Quan trọng ngang nhau ở <strong>cả 3 cấp quản trị</strong>.</p>
      <p style="margin-top:8px;"><strong>10 vai trò Mintzberg (3 nhóm):</strong></p>
      <ul style="padding-left:18px;margin-top:4px;">
        <li><strong>Quan hệ con người:</strong> Đại diện/biểu tượng (cắt băng khánh thành), Lãnh đạo, Liên hệ/liên kết ("người đi giữa").</li>
        <li><strong>Thông tin:</strong> Giám sát thông tin, Phổ biến/truyền thông (gửi nội quy mới), Phát ngôn.</li>
        <li><strong>Ra quyết định:</strong> Doanh nhân/dẫn đầu (chọn chiến dịch mới), Xử lý bất ổn (đình công/sự cố), Phân bổ nguồn lực, Đàm phán.</li>
      </ul>
      <div class="callout-amber" style="margin-top:10px;"><strong>Bẫy hay gặp:</strong> <em>"Tổ chức"</em> là chức năng quản trị, KHÔNG phải vai trò Mintzberg; <em>"Giám sát"</em> KHÔNG phải 1 trong 4 chức năng quản trị.</div>
    `,
    quiz: {
      q: "Khả năng phân tích, chẩn đoán tình huống và phân biệt nguyên nhân – kết quả thuộc kỹ năng nào?",
      opts: ["Kỹ năng con người", "Kỹ năng chuyên môn", "Kỹ năng tư duy (khái quát)", "Kỹ năng đàm phán"],
      ans: 2,
      exp: "Đây là kỹ năng tư duy (Conceptual skills) — quan trọng nhất đối với cấp cao."
    }
  },
  {
    id: "c1-methods-env",
    chapter: "C1",
    title: "1.3 Phương pháp, Môi trường & Văn hóa",
    summary: "3 phương pháp quản lý, định nghĩa đặc thù HUCE về môi trường và ma trận Cell 1–4.",
    html: `
      <table class="data-table compact">
        <thead><tr><th>Phương pháp</th><th>Cơ chế tác động</th><th>Từ khóa chốt HUCE</th></tr></thead>
        <tbody>
          <tr><td><strong>Hành chính</strong></td><td>Trực tiếp, bắt buộc, mệnh lệnh</td><td>Hệ thống tổ chức; vi phạm bị xử lý</td></tr>
          <tr><td><strong>Kinh tế</strong></td><td>Gián tiếp, đòn bẩy kinh tế</td><td>Chủ động lựa chọn phương án có lợi</td></tr>
          <tr><td><strong>Tâm lý – giáo dục</strong></td><td>Tâm tư, tình cảm, tự giác</td><td>Sức mạnh tinh thần + bầu không khí <strong>vui tươi</strong></td></tr>
        </tbody>
      </table>
      <div class="callout-amber" style="margin-top:10px;"><strong>Bẫy HUCE về Môi trường (PB-326, OTS-08):</strong> Môi trường của tổ chức = tất cả các yếu tố <strong>bao quanh bên ngoài</strong> có ảnh hưởng trực tiếp hoặc gián tiếp đến hoạt động của tổ chức (KHÔNG chọn "bên trong và bên ngoài").</div>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Mức độ thay đổi \\ Phức tạp</th><th>Ít yếu tố, giống nhau (Đơn giản)</th><th>Nhiều yếu tố, khác nhau (Phức tạp)</th></tr></thead>
        <tbody>
          <tr><td><strong>Không đổi (Ổn định)</strong></td><td><strong>Cell 1: Ổn định & đơn giản</strong><br/><em>(NQT ảnh hưởng LỚN NHẤT)</em></td><td>Ổn định & phức tạp</td></tr>
          <tr><td><strong>Thay đổi liên tục (Năng động)</strong></td><td>Đơn giản & năng động</td><td><strong>Cell 4: Phức tạp & năng động</strong><br/><em>(NQT ảnh hưởng ÍT NHẤT)</em></td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px;"><strong>Văn hóa tổ chức (7 khía cạnh):</strong> Văn hóa mạnh khi giá trị cốt lõi được lưu giữ sâu sắc & chia sẻ rộng rãi (VD: biết lịch sử công ty) → kết quả hoạt động cao. Nghi lễ = chuỗi hoạt động lặp lại; Câu chuyện = bài tường thuật sự kiện/con người.</p>
    `
  },
  {
    id: "c2-planning",
    chapter: "C2",
    title: "2.1 Chức năng Kế hoạch (BCG & SWOT)",
    summary: "Mục tiêu, lập kế hoạch, 6 bước quá trình và 2 ma trận chiến lược kinh điển.",
    html: `
      <p><strong>Định nghĩa điền khuyết (OTS-31):</strong> Xác định mục tiêu tổng thể → Xây dựng <strong>các mục tiêu</strong> cụ thể → chiến lược → <strong>các chính sách</strong> → thủ tục, quy tắc, chương trình, dự án, ngân sách.</p>
      <p style="margin-top:8px;"><strong>6 bước lập kế hoạch (Vở ghi):</strong> Nghiên cứu dự báo → Thiết lập mục tiêu → Phát hiện vấn đề → Xây dựng phương án → Đánh giá phương án → Lựa chọn phương án.</p>
      <div class="two-col-mini" style="margin-top:10px;">
        <div>
          <strong>Ma trận BCG</strong>
          <table class="data-table compact" style="margin-top:4px;">
            <thead><tr><th>Tăng trưởng \\ Thị phần</th><th>Thấp</th><th>Cao</th></tr></thead>
            <tbody>
              <tr><td><strong>Cao</strong></td><td>Dấu hỏi</td><td>Ngôi sao</td></tr>
              <tr><td><strong>Thấp</strong></td><td>Chó</td><td>Bò sữa</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <strong>Ma trận SWOT</strong>
          <table class="data-table compact" style="margin-top:4px;">
            <thead><tr><th>Nguồn \\ Tính chất</th><th>Có lợi</th><th>Có hại</th></tr></thead>
            <tbody>
              <tr><td><strong>Nội bộ</strong></td><td>S (Mạnh)</td><td>W (Yếu)</td></tr>
              <tr><td><strong>Bên ngoài</strong></td><td>O (Cơ hội)</td><td>T (Thách thức)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    quiz: {
      q: "Trong ma trận BCG, đơn vị kinh doanh có Tỉ lệ tăng trưởng thấp nhưng Tỉ lệ thị phần cao nằm ở ô nào?",
      opts: ["Ngôi sao", "Dấu hỏi", "Bò sữa", "Chó"],
      ans: 2,
      exp: "Tăng trưởng thấp + Thị phần cao = Bò sữa (Cash Cow)."
    }
  },
  {
    id: "c2-organizing",
    chapter: "C2",
    title: "2.2 Chức năng Tổ chức & 6 Cơ cấu",
    summary: "Quyền hạn, ủy quyền và bảng phân biệt nhanh 6 mô hình cơ cấu tổ chức HUCE.",
    html: `
      <p><strong>Quyền hạn (OTS-34):</strong> Quyền <strong>được ra lệnh</strong> trong giới hạn nhất định và đòi hỏi lệnh đó phải được thực hiện. <strong>Ủy quyền (OTS-01):</strong> Ủy nhiệm <strong>quyền hạn</strong> để cấp dưới thay mặt mình ra các <strong>quyết định</strong> (người ủy quyền <em>vẫn chịu trách nhiệm cuối cùng</em>).</p>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Kiểu cơ cấu</th><th>Đặc điểm nhận dạng</th><th>Ưu / Nhược & Bẫy thi</th></tr></thead>
        <tbody>
          <tr><td><strong>1. Trực tuyến</strong></td><td>Đơn tuyến, 1 cấp trên trực tiếp</td><td>(+) Thống nhất chỉ huy, nhanh. (−) Ít dùng chuyên gia</td></tr>
          <tr><td><strong>2. Chức năng</strong></td><td>Phòng CN <em>được ra lệnh trực tiếp</em></td><td>(+) Chuyên môn hóa. (−) <strong>Vi phạm 1 thủ trưởng</strong></td></tr>
          <tr><td><strong>3. Trực tuyến – CN</strong></td><td>Bộ phận CN tham mưu; LĐ tuyến quyết định</td><td>Bẫy OTS-04: KHÔNG chọn "Cả 3 đặc điểm"</td></tr>
          <tr><td><strong>4. Trực tuyến – TM</strong></td><td>Rút gọn: chỉ 1 nhóm tham mưu gọn nhẹ</td><td>Không tổ chức các phòng ban chức năng riêng</td></tr>
          <tr><td><strong>5. Ma trận</strong></td><td>Tuyến dọc (CN) × Tuyến ngang (dự án)</td><td>Phức tạp, không bền vững, mệnh lệnh song hành</td></tr>
          <tr><td><strong>6. Cơ cấu khung</strong></td><td>Chỉ giữ <strong>cốt cán cố định</strong>; còn lại thuê tạm thời</td><td>Phù hợp mùa vụ, đấu thầu, dự án xây dựng</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "c2-leading",
    chapter: "C2",
    title: "2.3 Lãnh đạo, Uy tín & 4 Học thuyết động viên",
    summary: "Định nghĩa bẫy số 1 về uy tín, kích thích động viên và Maslow/Herzberg/X-Y/McClelland.",
    html: `
      <div class="callout-blue"><strong>Uy tín nhà lãnh đạo (OTS-28):</strong> "Uy tín là <strong>mức độ hiệu quả</strong> sự tác động của cán bộ lãnh đạo <strong>đối với người khác</strong>." <em>(KHÔNG chọn 'người dưới quyền' hay 'mức độ kết quả').</em></div>
      <p style="margin-top:8px;"><strong>Kích thích động viên (OTS-05):</strong> Phải có đủ 2 vế — (1) phát hiện nhu cầu, lợi ích, động cơ làm việc + (2) tác động làm sẵn lòng tăng nỗ lực.</p>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Học thuyết</th><th>Nội dung cốt lõi (Vở ghi HUCE)</th></tr></thead>
        <tbody>
          <tr><td><strong>Maslow (5 bậc)</strong></td><td>Từ thấp lên cao: Sinh lí → An toàn → Giao lưu tình cảm → Tôn trọng, tin tưởng → Tự thể hiện</td></tr>
          <tr><td><strong>Herzberg (2 nhân tố)</strong></td><td><strong>Duy trì</strong> (môi trường: lương, chính sách, giao tiếp) vs <strong>Kích thích</strong> (bản thân công việc)</td></tr>
          <tr><td><strong>McGregor (X – Y)</strong></td><td>Thuyết X (tiêu cực: kiểm soát chặt) vs Thuyết Y (tích cực: trao quyền, dân chủ)</td></tr>
          <tr><td><strong>McClelland (3 nhu cầu)</strong></td><td>Thành đạt · Quyền lực · Tình cảm</td></tr>
        </tbody>
      </table>
    `,
    quiz: {
      q: "Theo thuyết Hai nhân tố của Frederick Herzberg, nhóm yếu tố nào nằm ở môi trường làm việc và khi thiếu sẽ gây bất mãn?",
      opts: ["Nhân tố kích thích (thúc đẩy)", "Nhân tố duy trì", "Nhu cầu tự thể hiện", "Nhu cầu quyền lực"],
      ans: 1,
      exp: "Nhóm nhân tố duy trì (chính sách, giao tiếp lãnh đạo, môi trường làm việc) ngăn bất mãn nhưng không tự tạo động lực mạnh như yếu tố công việc."
    }
  },
  {
    id: "c2-controlling",
    chapter: "C2",
    title: "2.4 Kiểm soát & Ma trận 4 trục phân loại",
    summary: "Định nghĩa nguyên văn, phân biệt nguyên tắc tiêu chuẩn vs điều chỉnh và 4 trục không được nhầm.",
    html: `
      <div class="callout-blue"><strong>Định nghĩa Kiểm soát (PB-255, PB-256):</strong> "Là quá trình <strong>xem xét, đo lường và chấn chỉnh (nếu có sai lệch xấu)</strong> việc thực hiện nhằm đảm bảo cho các mục tiêu, kế hoạch của tổ chức được hoàn thành một cách có hiệu quả." <em>(PB-255 tuyệt đối KHÔNG chọn "Cả 3 ý trên").</em></div>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Trục phân loại phương pháp</th><th>Các phương pháp THUỘC trục này</th></tr></thead>
        <tbody>
          <tr><td><strong>1. Theo quá trình hành động</strong></td><td>Kiểm soát trước hoạt động · Kiểm soát phòng chặn · Kiểm duyệt</td></tr>
          <tr><td><strong>2. Theo tần số cuộc kiểm soát</strong></td><td>Kiểm soát đột xuất · Kiểm soát định kỳ · Kiểm soát liên tục</td></tr>
          <tr><td><strong>3. Theo mức độ tổng quát nội dung</strong></td><td>Kiểm soát toàn bộ · Kiểm soát bộ phận · Kiểm soát cá nhân</td></tr>
          <tr><td><strong>4. Theo quan hệ đối tượng – chủ thể</strong></td><td>Nhà quản lí kiểm soát · Tự kiểm soát</td></tr>
        </tbody>
      </table>
      <div class="callout-amber" style="margin-top:10px;"><strong>2 bẫy dễ sai nhất:</strong><br/>1. <strong>"Tính linh hoạt"</strong> KHÔNG nằm trong nguyên tắc kiểm soát (PB-279).<br/>2. <strong>"Có sự tham gia rộng rãi của người thực hiện"</strong> chỉ thuộc bước <em>xây dựng tiêu chuẩn</em> (PB-280), KHÔNG phải bước <em>điều chỉnh</em> (PB-260).</div>
    `
  },
  {
    id: "c3-info-comm",
    chapter: "C3",
    title: "3.1 Thông tin & Truyền thông quản lý",
    summary: "3 vai trò, 6 trục phân loại thông tin, quy trình truyền thông và các rào cản.",
    html: `
      <p><strong>Thông tin (PB-295):</strong> Tin tức về những hiện tượng, những sự kiện, những hoạt động đã và đang xảy ra.</p>
      <p style="margin-top:6px;"><strong>3 vai trò (PB-283, OTS-15):</strong> (1) Đối tượng lao động, (2) Công cụ của nhà quản lý, (3) Yếu tố bảo đảm hoàn thành tốt nhiệm vụ.</p>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Trục phân loại thông tin</th><th>Ví dụ chuẩn HUCE</th></tr></thead>
        <tbody>
          <tr><td>Nguồn gốc</td><td>Thông tin từ người ra quyết định / từ kết quả</td></tr>
          <tr><td>Vật mang</td><td>Thông tin bằng văn bản (lời nói, tín hiệu)</td></tr>
          <tr><td>Phạm vi</td><td>Thông tin toàn diện / bộ phận</td></tr>
          <tr><td>Tính thời sự</td><td>Thông tin mới / cũ</td></tr>
          <tr><td>Mức độ bảo mật</td><td>Thông tin tuyệt mật / mật / phổ thông</td></tr>
          <tr><td>Mức độ xử lý</td><td>Thông tin sơ cấp / thứ cấp</td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px;"><strong>Chu trình truyền thông:</strong> <code>Người gửi → Mã hóa → Thông điệp → Kênh → Giải mã → Người nhận → Phản hồi (cuối cùng)</code>. Cơ cấu ngành dọc càng cao → <strong>Sàng lọc</strong> càng lớn. <strong>Phản hồi</strong> KHÔNG phải rào cản.</p>
    `,
    quiz: {
      q: "Yếu tố nào dưới đây KHÔNG phải là rào cản trong truyền thông cá nhân?",
      opts: ["Sàng lọc", "Nhận thức chọn lọc", "Phản hồi", "Khả năng phong phú"],
      ans: 2,
      exp: "Phản hồi (Feedback) là yếu tố cuối cùng giúp xác nhận và khắc phục rào cản truyền thông."
    }
  },
  {
    id: "c3-decision",
    chapter: "C3",
    title: "3.2 Quyết định quản lý",
    summary: "Định nghĩa, 6 yêu cầu, vai trò theo chức năng và Cá nhân vs Nhóm.",
    html: `
      <div class="callout-blue"><strong>Làm quyết định (PB-305):</strong> Chọn phương án <strong>Tốt nhất</strong> trong các phương án đưa ra nhằm giải quyết một vấn đề <strong>đã chín muồi</strong>. <em>(KHÔNG chọn "Phù hợp").</em></div>
      <p style="margin-top:8px;"><strong>6 yêu cầu chuẩn (PB-284, PB-307):</strong> Hợp pháp · Đạo đức · Khách quan & khoa học · Hệ thống · Tối ưu · Linh hoạt. (<em>"Tính khuyến khích, động viên"</em> KHÔNG phải yêu cầu).</p>
      <table class="data-table compact" style="margin-top:10px;">
        <thead><tr><th>Kiểu ra quyết định</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
        <tbody>
          <tr><td><strong>Cá nhân</strong></td><td>Nhanh chóng, kịp thời</td><td>Thiếu chính xác do thông tin thiếu hoàn chỉnh</td></tr>
          <tr><td><strong>Nhóm</strong></td><td>Thông tin hoàn chỉnh, nhiều phương án, tăng chấp nhận, tăng chính danh</td><td>Mất thời gian, khống chế thiểu số, áp lực quy phục, trách nhiệm lộn xộn</td></tr>
        </tbody>
      </table>
    `,
    quiz: {
      q: "Điền vào chỗ trống (PB-305): 'Làm quyết định là chọn phương án ... trong các phương án đưa ra nhằm giải quyết một vấn đề ...'",
      opts: ["Ưu thích ... sẽ xảy ra", "Tốt nhất ... đã chín muồi", "Phù hợp ... đã chín muồi", "Đại diện ... sắp xảy ra"],
      ans: 1,
      exp: "Chuẩn nguyên văn ngân hàng 328 câu HUCE bắt buộc là 'Tốt nhất ... đã chín muồi'."
    }
  },
  {
    id: "c4-enterprise",
    chapter: "C4",
    title: "4.1 Loại hình, Nhóm công ty & Quy mô DN",
    summary: "Bảng đối chiếu đầy đủ các mốc số thành viên, trách nhiệm pháp lý và quyền phát hành chứng khoán.",
    html: `
      <table class="data-table compact">
        <thead><tr><th>Loại hình</th><th>Thành viên / Cổ đông</th><th>Trách nhiệm</th><th>Phát hành CK</th></tr></thead>
        <tbody>
          <tr><td><strong>TNHH 2 TV+</strong></td><td>2 – 50 (tổ chức/cá nhân)</td><td>Hữu hạn</td><td>Không CP · <strong>Được</strong> trái phiếu</td></tr>
          <tr><td><strong>TNHH 1 TV</strong></td><td>1 (tổ chức/cá nhân)</td><td>Hữu hạn</td><td>Không CP · <strong>Được</strong> trái phiếu</td></tr>
          <tr><td><strong>Cổ phần</strong></td><td>≥ 3, không tối đa</td><td>Hữu hạn</td><td><strong>Được</strong> ra công chúng</td></tr>
          <tr><td><strong>Hợp danh</strong></td><td>≥ 2 TV hợp danh (cá nhân)</td><td><strong>Hỗn hợp</strong></td><td><strong>Cấm mọi loại</strong></td></tr>
          <tr><td><strong>Tư nhân (DNTN)</strong></td><td>1 cá nhân (chỉ lập 1 DNTN)</td><td><strong>Vô hạn</strong></td><td><strong>Cấm mọi loại</strong></td></tr>
          <tr><td><strong>Nhà nước (DNNN)</strong></td><td>NN giữ &gt; 50% (hoặc 100%)</td><td>Hữu hạn</td><td>Theo loại hình</td></tr>
        </tbody>
      </table>
      <p style="margin-top:8px;"><strong>Nhóm công ty:</strong> Tập đoàn/TCT không có tư cách pháp nhân. Công ty mẹ (&gt; 50% vốn hoặc quyền bổ nhiệm HĐQT/GĐ hoặc sửa điều lệ). Công ty con cùng mẹ ≥ <strong>65% vốn NN</strong> không được cùng góp vốn lập/mua DN mới.</p>
      <div class="callout-amber" style="margin-top:10px;"><strong>Quy mô DN (nguyên văn vở HUCE):</strong> Vừa: <strong>100–200 người</strong> (&lt; 200 tỉ) · Nhỏ: <strong>50–100 người</strong> (&lt; 50 tỉ) · Siêu nhỏ: <strong>&lt; 10 người</strong> (&lt; 10 tỉ).</div>
    `,
    quiz: {
      q: "Loại hình doanh nghiệp nào KHÔNG được phát hành cổ phần nhưng ĐƯỢC phép phát hành trái phiếu?",
      opts: ["Doanh nghiệp tư nhân", "Công ty hợp danh", "Công ty TNHH (1 TV và 2 TV+)", "Không có loại hình nào"],
      ans: 2,
      exp: "Công ty TNHH được phát hành trái phiếu nhưng không được phát hành cổ phần; DNTN và Hợp danh bị cấm mọi loại chứng khoán."
    }
  },
  {
    id: "c4-governance",
    chapter: "C4",
    title: "4.2 Quản trị DN vs Quản lý DN & 5 Mô hình",
    summary: "So sánh Chủ tịch HĐQT – CEO, quyền cổ đông, 5 mô hình và chỉ dấu quản trị tồi.",
    html: `
      <table class="data-table compact">
        <thead><tr><th>Tiêu chí</th><th>Quản trị doanh nghiệp</th><th>Quản lí doanh nghiệp</th></tr></thead>
        <tbody>
          <tr><td>Nhiệm vụ</td><td>Thiết lập cơ cấu, thể chế, mục tiêu, chiến lược</td><td>Tổ chức thực hiện</td></tr>
          <tr><td>Chủ thể</td><td><strong>Cấp cao nhất</strong></td><td>Cấp trung, cấp cơ sở</td></tr>
          <tr><td>Đối tượng</td><td><strong>Con người</strong></td><td>Công việc</td></tr>
          <tr><td>Vai trò</td><td><strong>Quyết định</strong></td><td>Điều hành</td></tr>
          <tr><td>Gắn với</td><td><strong>Chủ tịch HĐQT</strong></td><td>Giám đốc</td></tr>
        </tbody>
      </table>
      <p style="margin-top:8px;"><strong>5 mô hình quản trị:</strong> (1) Truyền thống (chia nhỏ – DN lớn), (2) <strong>Carver</strong> (không chia nhỏ – DN nhỏ), (3) Tập thể (quản lí ~ quản trị – DN nhỏ), (4) Vận hành (HĐQT trực tiếp vận hành – phi LN), (5) Quản lí (nhân viên được trả lương).</p>
      <p style="margin-top:6px;"><strong>Cổ đông không vận hành công ty.</strong> <strong>Gói thù lao CEO (5 khoản):</strong> Lương cơ sở, phụ cấp chi phí, thưởng, quyền chọn mua cổ phần, lợi ích khác.</p>
    `
  },
  {
    id: "c4-esg",
    chapter: "C4",
    title: "4.3 Quy tắc ESG & 8 bước triển khai",
    summary: "Chi tiết 3 trụ cột E–S–G, 6 lợi ích và thứ tự 8 bước bắt buộc.",
    html: `
      <table class="data-table compact">
        <thead><tr><th>Trụ cột</th><th>Các hạng mục chi tiết (Vở ghi HUCE)</th></tr></thead>
        <tbody>
          <tr><td><strong>Môi trường (E)</strong></td><td>Biến đổi khí hậu · Năng lượng · Tài nguyên thiên nhiên · Xử lí và tái chế chất thải</td></tr>
          <tr><td><strong>Xã hội (S)</strong></td><td>Quyền riêng tư & bảo mật · Đa dạng, công bằng & hòa nhập · Môi trường làm việc an toàn · Điều kiện làm việc</td></tr>
          <tr><td><strong>Quản trị (G)</strong></td><td>Công bố báo cáo ESG · Chống hối lộ & tham nhũng · Tính đa dạng & hòa nhập của HĐQT</td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px;"><strong>6 lợi ích:</strong> Tiết kiệm chi phí · Tiếp cận thị trường mới · Giảm thiểu rủi ro · Nâng cao danh tiếng/hình ảnh · Đáp ứng nhu cầu nhà đầu tư – khách hàng · Nâng cao năng lực cạnh tranh.</p>
      <p style="margin-top:8px;"><strong>8 bước triển khai ESG (đúng thứ tự):</strong></p>
      <ol style="padding-left:20px;margin-top:4px;line-height:1.7;">
        <li>Đảm bảo cam kết trong tổ chức</li>
        <li>Lựa chọn khung ESG phù hợp</li>
        <li>Đánh giá hiện trạng ESG của doanh nghiệp</li>
        <li>Xác định các cơ hội và lựa chọn trọng tâm</li>
        <li>Xác định mục tiêu ESG</li>
        <li>Lập kế hoạch ESG</li>
        <li>Tổ chức thực hiện kế hoạch ESG</li>
        <li>Kết thúc giai đoạn triển khai ESG</li>
      </ol>
    `,
    quiz: {
      q: "Trong quy trình 8 bước triển khai ESG của HUCE, bước nào diễn ra NGAY TRƯỚC 'Đánh giá hiện trạng ESG của doanh nghiệp'?",
      opts: ["Đảm bảo cam kết trong tổ chức", "Lựa chọn khung ESG phù hợp", "Xác định mục tiêu ESG", "Lập kế hoạch ESG"],
      ans: 1,
      exp: "Thứ tự: (1) Đảm bảo cam kết → (2) Lựa chọn khung ESG phù hợp → (3) Đánh giá hiện trạng ESG."
    }
  }
];
