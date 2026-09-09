document.addEventListener("DOMContentLoaded", function () {

    /*
     * Facility / Concierge 탭 메뉴
     *
     * 각 section 안의 탭 메뉴만 제어하도록
     * section 단위로 이벤트를 처리합니다.
     */

    const sections = document.querySelectorAll(
        ".facility-wrap, .concierge-wrap"
    );

    sections.forEach(function (section) {

        const tabButtons = section.querySelectorAll(".tab-menu button");

        tabButtons.forEach(function (button, index) {

            button.addEventListener("click", function () {

                // -----------------------------
                // 1. 현재 section의 탭 active 제거
                // -----------------------------
                const tabs = section.querySelectorAll(".tab-menu > li");

                tabs.forEach(function (tab) {
                    tab.classList.remove("active");
                });

                // 클릭한 탭 active
                this.parentElement.classList.add("active");


                // -----------------------------
                // 2. 콘텐츠 찾기
                // -----------------------------
                let contents;

                if (section.classList.contains("facility-wrap")) {

                    contents = section.querySelectorAll(
                        ".facility-list-wrap > div"
                    );

                } else if (section.classList.contains("concierge-wrap")) {

                    contents = section.querySelectorAll(
                        ".concierge-list-wrap > div"
                    );
                }


                // -----------------------------
                // 3. 모든 콘텐츠 숨기기
                // -----------------------------
                contents.forEach(function (content) {

                    content.classList.remove("active");
                    content.classList.remove("on");

                });


                // -----------------------------
                // 4. 클릭한 탭에 해당하는
                //    콘텐츠 표시
                // -----------------------------
                if (contents[index]) {

                    if (section.classList.contains("facility-wrap")) {

                        contents[index].classList.add("active");

                    } else {

                        contents[index].classList.add("on");

                    }
                }

            });

        });

    });

});